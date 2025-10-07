from sqlalchemy import Column, Integer, String, DateTime, Text, JSON, Boolean
from sqlalchemy.sql import func
from pydantic import BaseModel, EmailStr
from typing import Optional, List, Dict, Any
from datetime import datetime
from enum import Enum
from ..core.database import Base

class UserRole(str, Enum):
    STUDENT = "student"
    FACULTY = "faculty"
    ALUMNI = "alumni"
    ADMIN = "admin"

# SQLAlchemy Model
class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    role = Column(String(50), nullable=False)
    name = Column(String(255), nullable=False)
    batch = Column(String(10), nullable=True)
    department = Column(String(100), nullable=True)
    bio = Column(Text, nullable=True)
    current_company = Column(String(255), nullable=True)
    skills = Column(JSON, nullable=True)
    interests = Column(JSON, nullable=True)
    profile_picture = Column(String(500), nullable=True)
    verified = Column(Boolean, default=False)
    settings = Column(JSON, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

# Pydantic Models
class UserBase(BaseModel):
    email: EmailStr
    name: str
    role: Optional[UserRole] = UserRole.STUDENT
    batch: Optional[str] = None
    department: Optional[str] = None
    bio: Optional[str] = None
    current_company: Optional[str] = None
    skills: Optional[List[str]] = []
    interests: Optional[List[str]] = []

class UserCreate(UserBase):
    password: str
    invite_code: Optional[str] = None

class UserUpdate(BaseModel):
    name: Optional[str] = None
    bio: Optional[str] = None
    current_company: Optional[str] = None
    skills: Optional[List[str]] = None
    interests: Optional[List[str]] = None
    settings: Optional[Dict[str, Any]] = None

class UserResponse(BaseModel):
    id: int
    email: EmailStr
    name: str
    role: str
    batch: Optional[str] = None
    department: Optional[str] = None
    bio: Optional[str] = None
    current_company: Optional[str] = None
    skills: Optional[List[str]] = []
    interests: Optional[List[str]] = []
    profile_picture: Optional[str] = None
    verified: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class Token(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    user: UserResponse

class TokenRefresh(BaseModel):
    refresh_token: str

# MongoDB Document Schema
user_schema = {
    "_id": "ObjectId",
    "email": "string",
    "password_hash": "string", 
    "role": "string",
    "name": "string",
    "batch": "string",
    "department": "string",
    "bio": "string",
    "current_company": "string",
    "skills": ["string"],
    "interests": ["string"],
    "profile_picture": "string",
    "verified": "boolean",
    "settings": "object",
    "connections": ["ObjectId"],
    "created_at": "date",
    "updated_at": "date"
}