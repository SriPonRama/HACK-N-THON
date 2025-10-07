from fastapi import APIRouter, HTTPException, status, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import datetime
from bson import ObjectId
from ..core.database import get_db, get_mongodb
from ..core.security import get_current_user, require_role
from ..core.config import settings
from ..models.event import Event, EventCreate, EventUpdate, EventResponse, RSVPCreate, RSVPResponse, FeedbackCreate

router = APIRouter()

@router.post("/", response_model=EventResponse)
async def create_event(
    event_data: EventCreate,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a new event"""
    
    if settings.DATABASE_TYPE == "mysql":
        event = Event(
            creator_id=current_user["id"],
            title=event_data.title,
            description=event_data.description,
            event_type=event_data.event_type,
            start_at=event_data.start_at,
            end_at=event_data.end_at,
            venue=event_data.venue,
            virtual_link=event_data.virtual_link,
            capacity=event_data.capacity,
            tags=event_data.tags,
            registration_required=event_data.registration_required
        )
        
        db.add(event)
        db.commit()
        db.refresh(event)
        
        from ..models.user import User
        creator = db.query(User).filter(User.id == event.creator_id).first()
        
        return EventResponse(
            id=event.id,
            creator_id=event.creator_id,
            creator_name=creator.name,
            title=event.title,
            description=event.description,
            event_type=event.event_type,
            start_at=event.start_at,
            end_at=event.end_at,
            venue=event.venue,
            virtual_link=event.virtual_link,
            capacity=event.capacity,
            tags=event.tags or [],
            registration_required=event.registration_required,
            is_featured=False,
            attendees_count=0,
            created_at=event.created_at
        )
        
    else:  # MongoDB
        mongodb = get_mongodb()
        event_doc = {
            "creator_id": ObjectId(current_user["id"]),
            "title": event_data.title,
            "description": event_data.description,
            "event_type": event_data.event_type,
            "start_at": event_data.start_at,
            "end_at": event_data.end_at,
            "venue": event_data.venue,
            "virtual_link": event_data.virtual_link,
            "capacity": event_data.capacity,
            "tags": event_data.tags or [],
            "registration_required": event_data.registration_required,
            "is_featured": False,
            "rsvps": [],
            "feedback": [],
            "analytics": {"views": 0, "registrations": 0, "attendance": 0},
            "created_at": datetime.utcnow()
        }
        
        result = await mongodb.events.insert_one(event_doc)
        creator = await mongodb.users.find_one({"_id": ObjectId(current_user["id"])})
        
        return EventResponse(
            id=str(result.inserted_id),
            creator_id=current_user["id"],
            creator_name=creator["name"],
            title=event_data.title,
            description=event_data.description,
            event_type=event_data.event_type,
            start_at=event_data.start_at,
            end_at=event_data.end_at,
            venue=event_data.venue,
            virtual_link=event_data.virtual_link,
            capacity=event_data.capacity,
            tags=event_data.tags or [],
            registration_required=event_data.registration_required,
            is_featured=False,
            attendees_count=0,
            created_at=event_doc["created_at"]
        )

@router.get("/", response_model=List[EventResponse])
async def get_events(
    event_type: Optional[str] = Query(None),
    tag: Optional[str] = Query(None),
    from_date: Optional[datetime] = Query(None),
    to_date: Optional[datetime] = Query(None),
    query: Optional[str] = Query(None),
    limit: int = Query(20, le=100),
    offset: int = Query(0),
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get events with filters"""
    
    if settings.DATABASE_TYPE == "mysql":
        from ..models.user import User
        
        query_obj = db.query(Event)
        
        if event_type:
            query_obj = query_obj.filter(Event.event_type == event_type)
        if from_date:
            query_obj = query_obj.filter(Event.start_at >= from_date)
        if to_date:
            query_obj = query_obj.filter(Event.start_at <= to_date)
        if query:
            query_obj = query_obj.filter(Event.title.contains(query))
        
        events = query_obj.order_by(Event.start_at).offset(offset).limit(limit).all()
        
        result = []
        for event in events:
            creator = db.query(User).filter(User.id == event.creator_id).first()
            from ..models.event import RSVP
            attendees_count = db.query(RSVP).filter(
                RSVP.event_id == event.id,
                RSVP.status == "attending"
            ).count()
            
            user_rsvp = db.query(RSVP).filter(
                RSVP.event_id == event.id,
                RSVP.user_id == current_user["id"]
            ).first()
            
            result.append(EventResponse(
                id=event.id,
                creator_id=event.creator_id,
                creator_name=creator.name,
                title=event.title,
                description=event.description,
                event_type=event.event_type,
                start_at=event.start_at,
                end_at=event.end_at,
                venue=event.venue,
                virtual_link=event.virtual_link,
                capacity=event.capacity,
                tags=event.tags or [],
                registration_required=event.registration_required,
                is_featured=event.is_featured,
                attendees_count=attendees_count,
                user_rsvp_status=user_rsvp.status if user_rsvp else None,
                created_at=event.created_at
            ))
        
        return result
        
    else:  # MongoDB
        mongodb = get_mongodb()
        filter_query = {}
        
        if event_type:
            filter_query["event_type"] = event_type
        if from_date:
            filter_query["start_at"] = {"$gte": from_date}
        if to_date:
            filter_query.setdefault("start_at", {})["$lte"] = to_date
        if query:
            filter_query["title"] = {"$regex": query, "$options": "i"}
        if tag:
            filter_query["tags"] = tag
        
        cursor = mongodb.events.find(filter_query).sort("start_at", 1).skip(offset).limit(limit)
        events = await cursor.to_list(length=limit)
        
        result = []
        for event in events:
            creator = await mongodb.users.find_one({"_id": event["creator_id"]})
            rsvps = event.get("rsvps", [])
            attendees_count = len([r for r in rsvps if r["status"] == "attending"])
            
            user_rsvp = next((r for r in rsvps if str(r["user_id"]) == current_user["id"]), None)
            
            result.append(EventResponse(
                id=str(event["_id"]),
                creator_id=str(event["creator_id"]),
                creator_name=creator["name"],
                title=event["title"],
                description=event.get("description"),
                event_type=event["event_type"],
                start_at=event["start_at"],
                end_at=event["end_at"],
                venue=event.get("venue"),
                virtual_link=event.get("virtual_link"),
                capacity=event.get("capacity"),
                tags=event.get("tags", []),
                registration_required=event.get("registration_required", True),
                is_featured=event.get("is_featured", False),
                attendees_count=attendees_count,
                user_rsvp_status=user_rsvp["status"] if user_rsvp else None,
                created_at=event["created_at"]
            ))
        
        return result

@router.post("/{event_id}/rsvp")
async def rsvp_event(
    event_id: str,
    rsvp_data: RSVPCreate,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """RSVP to an event"""
    
    if settings.DATABASE_TYPE == "mysql":
        from ..models.event import RSVP
        
        # Check if RSVP already exists
        existing_rsvp = db.query(RSVP).filter(
            RSVP.event_id == event_id,
            RSVP.user_id == current_user["id"]
        ).first()
        
        if existing_rsvp:
            existing_rsvp.status = rsvp_data.status
        else:
            rsvp = RSVP(
                event_id=event_id,
                user_id=current_user["id"],
                status=rsvp_data.status
            )
            db.add(rsvp)
        
        db.commit()
        
    else:  # MongoDB
        mongodb = get_mongodb()
        
        # Update or add RSVP
        await mongodb.events.update_one(
            {"_id": ObjectId(event_id)},
            {
                "$pull": {"rsvps": {"user_id": ObjectId(current_user["id"])}},
            }
        )
        
        await mongodb.events.update_one(
            {"_id": ObjectId(event_id)},
            {
                "$push": {
                    "rsvps": {
                        "user_id": ObjectId(current_user["id"]),
                        "status": rsvp_data.status,
                        "created_at": datetime.utcnow()
                    }
                }
            }
        )
    
    return {"message": f"RSVP updated to {rsvp_data.status}"}

@router.post("/{event_id}/feedback")
async def add_feedback(
    event_id: str,
    feedback_data: FeedbackCreate,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Add feedback for an event"""
    
    if settings.DATABASE_TYPE == "mysql":
        from ..models.event import EventFeedback
        
        feedback = EventFeedback(
            event_id=event_id,
            user_id=current_user["id"],
            rating=feedback_data.rating,
            comments=feedback_data.comments
        )
        
        db.add(feedback)
        db.commit()
        
    else:  # MongoDB
        mongodb = get_mongodb()
        
        await mongodb.events.update_one(
            {"_id": ObjectId(event_id)},
            {
                "$push": {
                    "feedback": {
                        "user_id": ObjectId(current_user["id"]),
                        "rating": feedback_data.rating,
                        "comments": feedback_data.comments,
                        "created_at": datetime.utcnow()
                    }
                }
            }
        )
    
    return {"message": "Feedback added successfully"}