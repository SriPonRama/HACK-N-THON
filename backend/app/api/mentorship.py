from fastapi import APIRouter, HTTPException, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import datetime
from bson import ObjectId
from ..core.database import get_db, get_mongodb
from ..core.security import get_current_user
from ..core.config import settings
from pydantic import BaseModel

router = APIRouter()

class MentorshipRequest(BaseModel):
    mentor_id: str
    topics: List[str]
    message: Optional[str] = None

class MentorshipResponse(BaseModel):
    id: str
    mentor_id: str
    mentor_name: str
    mentee_id: str
    mentee_name: str
    topics: List[str]
    status: str
    message: Optional[str] = None
    created_at: datetime

class MentorRecommendation(BaseModel):
    id: str
    name: str
    department: str
    current_company: Optional[str] = None
    skills: List[str]
    match_score: float
    profile_picture: Optional[str] = None

@router.post("/request")
async def request_mentorship(
    request_data: MentorshipRequest,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Request mentorship from a mentor"""
    
    if settings.DATABASE_TYPE == "mysql":
        # Implementation for MySQL
        pass
        
    else:  # MongoDB
        mongodb = get_mongodb()
        
        # Check if request already exists
        existing = await mongodb.mentorships.find_one({
            "mentor_id": ObjectId(request_data.mentor_id),
            "mentee_id": ObjectId(current_user["id"]),
            "status": {"$in": ["pending", "accepted"]}
        })
        
        if existing:
            raise HTTPException(status_code=400, detail="Mentorship request already exists")
        
        # Create mentorship request
        mentorship_doc = {
            "mentor_id": ObjectId(request_data.mentor_id),
            "mentee_id": ObjectId(current_user["id"]),
            "topics": request_data.topics,
            "message": request_data.message,
            "status": "pending",
            "created_at": datetime.utcnow()
        }
        
        await mongodb.mentorships.insert_one(mentorship_doc)
        
        return {"message": "Mentorship request sent successfully"}

@router.get("/requests", response_model=List[MentorshipResponse])
async def get_mentorship_requests(
    type: str = Query("received", description="received or sent"),
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get mentorship requests (received or sent)"""
    
    if settings.DATABASE_TYPE == "mysql":
        # Implementation for MySQL
        return []
        
    else:  # MongoDB
        mongodb = get_mongodb()
        
        if type == "received":
            filter_query = {"mentor_id": ObjectId(current_user["id"])}
        else:
            filter_query = {"mentee_id": ObjectId(current_user["id"])}
        
        requests = await mongodb.mentorships.find(filter_query).sort("created_at", -1).to_list(length=50)
        
        result = []
        for req in requests:
            mentor = await mongodb.users.find_one({"_id": req["mentor_id"]})
            mentee = await mongodb.users.find_one({"_id": req["mentee_id"]})
            
            result.append(MentorshipResponse(
                id=str(req["_id"]),
                mentor_id=str(req["mentor_id"]),
                mentor_name=mentor["name"],
                mentee_id=str(req["mentee_id"]),
                mentee_name=mentee["name"],
                topics=req["topics"],
                status=req["status"],
                message=req.get("message"),
                created_at=req["created_at"]
            ))
        
        return result

@router.patch("/{mentorship_id}")
async def update_mentorship_status(
    mentorship_id: str,
    status: str,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Update mentorship request status (accept/reject)"""
    
    if status not in ["accepted", "rejected"]:
        raise HTTPException(status_code=400, detail="Invalid status")
    
    if settings.DATABASE_TYPE == "mysql":
        # Implementation for MySQL
        pass
        
    else:  # MongoDB
        mongodb = get_mongodb()
        
        # Verify user is the mentor
        mentorship = await mongodb.mentorships.find_one({
            "_id": ObjectId(mentorship_id),
            "mentor_id": ObjectId(current_user["id"])
        })
        
        if not mentorship:
            raise HTTPException(status_code=404, detail="Mentorship request not found")
        
        await mongodb.mentorships.update_one(
            {"_id": ObjectId(mentorship_id)},
            {"$set": {"status": status, "updated_at": datetime.utcnow()}}
        )
        
        return {"message": f"Mentorship request {status}"}

@router.get("/matches", response_model=List[MentorRecommendation])
async def get_mentor_recommendations(
    skills: Optional[str] = Query(None, description="Comma-separated skills"),
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get mentor recommendations based on skills and interests"""
    
    if settings.DATABASE_TYPE == "mysql":
        # Implementation for MySQL
        return []
        
    else:  # MongoDB
        mongodb = get_mongodb()
        
        # Get current user's skills and interests
        user = await mongodb.users.find_one({"_id": ObjectId(current_user["id"])})
        user_skills = user.get("skills", [])
        user_interests = user.get("interests", [])
        
        if skills:
            search_skills = [s.strip() for s in skills.split(",")]
        else:
            search_skills = user_skills + user_interests
        
        # Find potential mentors (alumni and faculty)
        mentors = await mongodb.users.find({
            "role": {"$in": ["alumni", "faculty"]},
            "_id": {"$ne": ObjectId(current_user["id"])},
            "skills": {"$in": search_skills}
        }).to_list(length=20)
        
        recommendations = []
        for mentor in mentors:
            mentor_skills = mentor.get("skills", [])
            
            # Calculate match score
            skill_overlap = len(set(search_skills) & set(mentor_skills))
            dept_match = 1 if mentor.get("department") == user.get("department") else 0
            
            match_score = (skill_overlap * 0.7) + (dept_match * 0.3)
            
            if match_score > 0:
                recommendations.append(MentorRecommendation(
                    id=str(mentor["_id"]),
                    name=mentor["name"],
                    department=mentor.get("department", ""),
                    current_company=mentor.get("current_company"),
                    skills=mentor_skills,
                    match_score=match_score,
                    profile_picture=mentor.get("profile_picture")
                ))
        
        # Sort by match score
        recommendations.sort(key=lambda x: x.match_score, reverse=True)
        
        return recommendations[:10]