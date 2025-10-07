from sqlalchemy import Column, Integer, String, DateTime, Text, JSON, ForeignKey, Boolean
from sqlalchemy.sql import func
from pydantic import BaseModel
from typing import Optional, List, Dict, Any
from datetime import datetime
from enum import Enum
from ..core.database import Base

class RSVPStatus(str, Enum):
    ATTENDING = "attending"
    MAYBE = "maybe"
    NOT_ATTENDING = "not_attending"

class EventType(str, Enum):
    ACADEMIC = "academic"
    SOCIAL = "social"
    CAREER = "career"
    SPORTS = "sports"
    CULTURAL = "cultural"
    WORKSHOP = "workshop"
    SEMINAR = "seminar"

# SQLAlchemy Models
class Event(Base):
    __tablename__ = "events"
    
    id = Column(Integer, primary_key=True, index=True)
    creator_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    title = Column(String(255), nullable=False)
    description = Column(Text, nullable=True)
    event_type = Column(String(50), nullable=False)
    start_at = Column(DateTime(timezone=True), nullable=False)
    end_at = Column(DateTime(timezone=True), nullable=False)
    venue = Column(String(255), nullable=True)
    virtual_link = Column(String(500), nullable=True)
    capacity = Column(Integer, nullable=True)
    tags = Column(JSON, nullable=True)
    banner_image = Column(String(500), nullable=True)
    is_featured = Column(Boolean, default=False)
    registration_required = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class RSVP(Base):
    __tablename__ = "rsvps"
    
    id = Column(Integer, primary_key=True, index=True)
    event_id = Column(Integer, ForeignKey("events.id"), nullable=False)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    status = Column(String(20), nullable=False)
    checked_in_at = Column(DateTime(timezone=True), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class EventFeedback(Base):
    __tablename__ = "event_feedback"
    
    id = Column(Integer, primary_key=True, index=True)
    event_id = Column(Integer, ForeignKey("events.id"), nullable=False)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    rating = Column(Integer, nullable=False)  # 1-5
    comments = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

# Pydantic Models
class EventBase(BaseModel):
    title: str
    description: Optional[str] = None
    event_type: EventType
    start_at: datetime
    end_at: datetime
    venue: Optional[str] = None
    virtual_link: Optional[str] = None
    capacity: Optional[int] = None
    tags: Optional[List[str]] = []
    registration_required: bool = True

class EventCreate(EventBase):
    pass

class EventUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    event_type: Optional[EventType] = None
    start_at: Optional[datetime] = None
    end_at: Optional[datetime] = None
    venue: Optional[str] = None
    virtual_link: Optional[str] = None
    capacity: Optional[int] = None
    tags: Optional[List[str]] = None

class RSVPCreate(BaseModel):
    status: RSVPStatus

class RSVPResponse(BaseModel):
    id: int
    user_id: int
    user_name: str
    status: RSVPStatus
    checked_in_at: Optional[datetime] = None
    created_at: datetime
    
    class Config:
        from_attributes = True

class EventResponse(EventBase):
    id: int
    creator_id: int
    creator_name: str
    banner_image: Optional[str] = None
    is_featured: bool
    attendees_count: int
    user_rsvp_status: Optional[RSVPStatus] = None
    created_at: datetime
    
    class Config:
        from_attributes = True

class FeedbackCreate(BaseModel):
    rating: int
    comments: Optional[str] = None

class FeedbackResponse(BaseModel):
    id: int
    user_id: int
    user_name: str
    rating: int
    comments: Optional[str] = None
    created_at: datetime
    
    class Config:
        from_attributes = True

# MongoDB Document Schema
event_schema = {
    "_id": "ObjectId",
    "creator_id": "ObjectId",
    "title": "string",
    "description": "string",
    "event_type": "string",
    "start_at": "date",
    "end_at": "date",
    "venue": "string",
    "virtual_link": "string",
    "capacity": "number",
    "tags": ["string"],
    "banner_image": "string",
    "is_featured": "boolean",
    "registration_required": "boolean",
    "rsvps": [
        {
            "user_id": "ObjectId",
            "status": "string",
            "checked_in_at": "date",
            "created_at": "date"
        }
    ],
    "feedback": [
        {
            "user_id": "ObjectId",
            "rating": "number",
            "comments": "string",
            "created_at": "date"
        }
    ],
    "analytics": {
        "views": "number",
        "registrations": "number",
        "attendance": "number"
    },
    "created_at": "date",
    "updated_at": "date"
}