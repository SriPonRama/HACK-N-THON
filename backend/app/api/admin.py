from fastapi import APIRouter, HTTPException, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Dict, Any
from datetime import datetime, timedelta
from bson import ObjectId
from ..core.database import get_db, get_mongodb
from ..core.security import get_current_user, require_role
from ..core.config import settings
from pydantic import BaseModel

router = APIRouter()

class UserManagement(BaseModel):
    id: str
    name: str
    email: str
    role: str
    verified: bool
    created_at: datetime

class AnalyticsResponse(BaseModel):
    total_users: int
    active_users: int
    total_events: int
    total_posts: int
    user_growth: List[Dict[str, Any]]
    engagement_metrics: Dict[str, Any]

@router.get("/users", response_model=List[UserManagement])
async def get_all_users(
    role: str = Query(None),
    verified: bool = Query(None),
    limit: int = Query(50, le=100),
    offset: int = Query(0),
    current_user: dict = Depends(require_role(["admin"])),
    db: Session = Depends(get_db)
):
    """Get all users for admin management"""
    
    if settings.DATABASE_TYPE == "mysql":
        from ..models.user import User
        
        query = db.query(User)
        
        if role:
            query = query.filter(User.role == role)
        if verified is not None:
            query = query.filter(User.verified == verified)
        
        users = query.offset(offset).limit(limit).all()
        
        return [
            UserManagement(
                id=str(user.id),
                name=user.name,
                email=user.email,
                role=user.role,
                verified=user.verified,
                created_at=user.created_at
            )
            for user in users
        ]
        
    else:  # MongoDB
        mongodb = get_mongodb()
        
        filter_query = {}
        if role:
            filter_query["role"] = role
        if verified is not None:
            filter_query["verified"] = verified
        
        users = await mongodb.users.find(filter_query).skip(offset).limit(limit).to_list(length=limit)
        
        return [
            UserManagement(
                id=str(user["_id"]),
                name=user["name"],
                email=user["email"],
                role=user["role"],
                verified=user.get("verified", False),
                created_at=user["created_at"]
            )
            for user in users
        ]

@router.patch("/users/{user_id}/verify")
async def verify_user(
    user_id: str,
    current_user: dict = Depends(require_role(["admin"])),
    db: Session = Depends(get_db)
):
    """Verify a user account"""
    
    if settings.DATABASE_TYPE == "mysql":
        from ..models.user import User
        
        user = db.query(User).filter(User.id == user_id).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")
        
        user.verified = True
        db.commit()
        
    else:  # MongoDB
        mongodb = get_mongodb()
        
        result = await mongodb.users.update_one(
            {"_id": ObjectId(user_id)},
            {"$set": {"verified": True}}
        )
        
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="User not found")
    
    return {"message": "User verified successfully"}

@router.delete("/users/{user_id}")
async def delete_user(
    user_id: str,
    current_user: dict = Depends(require_role(["admin"])),
    db: Session = Depends(get_db)
):
    """Delete a user account"""
    
    if settings.DATABASE_TYPE == "mysql":
        from ..models.user import User
        
        user = db.query(User).filter(User.id == user_id).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")
        
        db.delete(user)
        db.commit()
        
    else:  # MongoDB
        mongodb = get_mongodb()
        
        result = await mongodb.users.delete_one({"_id": ObjectId(user_id)})
        
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="User not found")
    
    return {"message": "User deleted successfully"}

@router.get("/analytics", response_model=AnalyticsResponse)
async def get_analytics(
    from_date: datetime = Query(None),
    to_date: datetime = Query(None),
    current_user: dict = Depends(require_role(["admin"])),
    db: Session = Depends(get_db)
):
    """Get platform analytics"""
    
    if not from_date:
        from_date = datetime.utcnow() - timedelta(days=30)
    if not to_date:
        to_date = datetime.utcnow()
    
    if settings.DATABASE_TYPE == "mysql":
        from ..models.user import User
        from ..models.post import Post
        from ..models.event import Event
        
        total_users = db.query(User).count()
        active_users = db.query(User).filter(
            User.created_at >= from_date
        ).count()
        total_events = db.query(Event).count()
        total_posts = db.query(Post).count()
        
        # User growth data (simplified)
        user_growth = []
        for i in range(7):
            date = from_date + timedelta(days=i)
            count = db.query(User).filter(User.created_at <= date).count()
            user_growth.append({
                "date": date.isoformat(),
                "count": count
            })
        
        engagement_metrics = {
            "posts_per_user": total_posts / max(total_users, 1),
            "events_per_week": total_events / 4,
            "active_percentage": (active_users / max(total_users, 1)) * 100
        }
        
    else:  # MongoDB
        mongodb = get_mongodb()
        
        total_users = await mongodb.users.count_documents({})
        active_users = await mongodb.users.count_documents({
            "created_at": {"$gte": from_date}
        })
        total_events = await mongodb.events.count_documents({})
        total_posts = await mongodb.posts.count_documents({})
        
        # User growth data
        user_growth = []
        for i in range(7):
            date = from_date + timedelta(days=i)
            count = await mongodb.users.count_documents({
                "created_at": {"$lte": date}
            })
            user_growth.append({
                "date": date.isoformat(),
                "count": count
            })
        
        engagement_metrics = {
            "posts_per_user": total_posts / max(total_users, 1),
            "events_per_week": total_events / 4,
            "active_percentage": (active_users / max(total_users, 1)) * 100
        }
    
    return AnalyticsResponse(
        total_users=total_users,
        active_users=active_users,
        total_events=total_events,
        total_posts=total_posts,
        user_growth=user_growth,
        engagement_metrics=engagement_metrics
    )

@router.post("/announcements")
async def create_announcement(
    title: str,
    content: str,
    target_roles: List[str] = None,
    current_user: dict = Depends(require_role(["admin"])),
    db: Session = Depends(get_db)
):
    """Create platform-wide announcement"""
    
    if settings.DATABASE_TYPE == "mysql":
        # Implementation for MySQL
        pass
        
    else:  # MongoDB
        mongodb = get_mongodb()
        
        announcement = {
            "title": title,
            "content": content,
            "target_roles": target_roles or ["student", "faculty", "alumni"],
            "created_by": ObjectId(current_user["id"]),
            "created_at": datetime.utcnow(),
            "active": True
        }
        
        await mongodb.announcements.insert_one(announcement)
        
        # Create notifications for target users
        filter_query = {}
        if target_roles:
            filter_query["role"] = {"$in": target_roles}
        
        users = await mongodb.users.find(filter_query).to_list(length=None)
        
        notifications = []
        for user in users:
            notifications.append({
                "user_id": user["_id"],
                "type": "announcement",
                "title": title,
                "content": content,
                "read": False,
                "created_at": datetime.utcnow()
            })
        
        if notifications:
            await mongodb.notifications.insert_many(notifications)
    
    return {"message": "Announcement created and notifications sent"}