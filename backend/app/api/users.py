from fastapi import APIRouter, HTTPException, status, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import datetime
from bson import ObjectId
from ..core.database import get_db, get_mongodb
from ..core.security import get_current_user
from ..core.config import settings
from ..models.user import User, UserUpdate, UserResponse

router = APIRouter()

@router.get("/search", response_model=List[UserResponse])
async def search_users(
    q: Optional[str] = Query(None, description="Search query"),
    role: Optional[str] = Query(None, description="Filter by role"),
    department: Optional[str] = Query(None, description="Filter by department"),
    skills: Optional[str] = Query(None, description="Filter by skills (comma-separated)"),
    limit: int = Query(20, le=100),
    offset: int = Query(0),
    db: Session = Depends(get_db)
):
    """Search users with filters"""
    
    if settings.DATABASE_TYPE == "mysql":
        query = db.query(User)
        
        if q:
            query = query.filter(User.name.contains(q))
        if role:
            query = query.filter(User.role == role)
        if department:
            query = query.filter(User.department == department)
        if skills:
            skill_list = [s.strip() for s in skills.split(",")]
            # Simple JSON contains search (MySQL 5.7+)
            for skill in skill_list:
                query = query.filter(User.skills.contains(skill))
        
        users = query.offset(offset).limit(limit).all()
        return [UserResponse.from_orm(user) for user in users]
        
    else:  # MongoDB
        mongodb = get_mongodb()
        filter_query = {}
        
        if q:
            filter_query["name"] = {"$regex": q, "$options": "i"}
        if role:
            filter_query["role"] = role
        if department:
            filter_query["department"] = department
        if skills:
            skill_list = [s.strip() for s in skills.split(",")]
            filter_query["skills"] = {"$in": skill_list}
        
        cursor = mongodb.users.find(filter_query).skip(offset).limit(limit)
        users = await cursor.to_list(length=limit)
        
        return [
            UserResponse(
                id=str(user["_id"]),
                email=user["email"],
                name=user["name"],
                role=user["role"],
                batch=user.get("batch"),
                department=user.get("department"),
                bio=user.get("bio"),
                current_company=user.get("current_company"),
                skills=user.get("skills", []),
                interests=user.get("interests", []),
                profile_picture=user.get("profile_picture"),
                verified=user.get("verified", False),
                created_at=user["created_at"]
            )
            for user in users
        ]

@router.get("/{user_id}", response_model=UserResponse)
async def get_user_profile(user_id: str, db: Session = Depends(get_db)):
    """Get user profile by ID"""
    
    if settings.DATABASE_TYPE == "mysql":
        user = db.query(User).filter(User.id == user_id).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")
        return UserResponse.from_orm(user)
        
    else:  # MongoDB
        mongodb = get_mongodb()
        user = await mongodb.users.find_one({"_id": ObjectId(user_id)})
        if not user:
            raise HTTPException(status_code=404, detail="User not found")
        
        return UserResponse(
            id=str(user["_id"]),
            email=user["email"],
            name=user["name"],
            role=user["role"],
            batch=user.get("batch"),
            department=user.get("department"),
            bio=user.get("bio"),
            current_company=user.get("current_company"),
            skills=user.get("skills", []),
            interests=user.get("interests", []),
            profile_picture=user.get("profile_picture"),
            verified=user.get("verified", False),
            created_at=user["created_at"]
        )

@router.put("/{user_id}", response_model=UserResponse)
async def update_user_profile(
    user_id: str,
    user_update: UserUpdate,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Update user profile"""
    
    # Check if user can update this profile
    if current_user["id"] != user_id and current_user["role"] != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to update this profile"
        )
    
    if settings.DATABASE_TYPE == "mysql":
        user = db.query(User).filter(User.id == user_id).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")
        
        # Update fields
        update_data = user_update.dict(exclude_unset=True)
        for field, value in update_data.items():
            setattr(user, field, value)
        
        db.commit()
        db.refresh(user)
        return UserResponse.from_orm(user)
        
    else:  # MongoDB
        mongodb = get_mongodb()
        update_data = user_update.dict(exclude_unset=True)
        
        result = await mongodb.users.update_one(
            {"_id": ObjectId(user_id)},
            {"$set": update_data}
        )
        
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="User not found")
        
        user = await mongodb.users.find_one({"_id": ObjectId(user_id)})
        return UserResponse(
            id=str(user["_id"]),
            email=user["email"],
            name=user["name"],
            role=user["role"],
            batch=user.get("batch"),
            department=user.get("department"),
            bio=user.get("bio"),
            current_company=user.get("current_company"),
            skills=user.get("skills", []),
            interests=user.get("interests", []),
            profile_picture=user.get("profile_picture"),
            verified=user.get("verified", False),
            created_at=user["created_at"]
        )

@router.post("/connections/request")
async def send_connection_request(
    to_user_id: str,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Send connection request"""
    
    if settings.DATABASE_TYPE == "mysql":
        # Check if connection already exists
        from ..models.connection import Connection
        existing = db.query(Connection).filter(
            ((Connection.requester_id == current_user["id"]) & (Connection.accepter_id == to_user_id)) |
            ((Connection.requester_id == to_user_id) & (Connection.accepter_id == current_user["id"]))
        ).first()
        
        if existing:
            raise HTTPException(status_code=400, detail="Connection already exists or pending")
        
        connection = Connection(
            requester_id=current_user["id"],
            accepter_id=to_user_id,
            status="pending"
        )
        db.add(connection)
        db.commit()
        
    else:  # MongoDB
        mongodb = get_mongodb()
        # Add to pending connections
        await mongodb.connections.insert_one({
            "requester_id": ObjectId(current_user["id"]),
            "accepter_id": ObjectId(to_user_id),
            "status": "pending",
            "created_at": datetime.utcnow()
        })
    
    return {"message": "Connection request sent"}

@router.post("/connections/respond")
async def respond_to_connection(
    request_id: str,
    action: str,  # accept or reject
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Respond to connection request"""
    
    if action not in ["accept", "reject"]:
        raise HTTPException(status_code=400, detail="Invalid action")
    
    if settings.DATABASE_TYPE == "mysql":
        from ..models.connection import Connection
        connection = db.query(Connection).filter(
            Connection.id == request_id,
            Connection.accepter_id == current_user["id"],
            Connection.status == "pending"
        ).first()
        
        if not connection:
            raise HTTPException(status_code=404, detail="Connection request not found")
        
        connection.status = "accepted" if action == "accept" else "rejected"
        db.commit()
        
    else:  # MongoDB
        mongodb = get_mongodb()
        result = await mongodb.connections.update_one(
            {
                "_id": ObjectId(request_id),
                "accepter_id": ObjectId(current_user["id"]),
                "status": "pending"
            },
            {"$set": {"status": "accepted" if action == "accept" else "rejected"}}
        )
        
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Connection request not found")
    
    return {"message": f"Connection request {action}ed"}