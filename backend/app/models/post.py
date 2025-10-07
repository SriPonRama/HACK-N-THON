from sqlalchemy import Column, Integer, String, DateTime, Text, JSON, ForeignKey
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from pydantic import BaseModel
from typing import Optional, List, Dict, Any
from datetime import datetime
from enum import Enum
from ..core.database import Base

class PostVisibility(str, Enum):
    PUBLIC = "public"
    CONNECTIONS = "connections"
    PRIVATE = "private"

# SQLAlchemy Models
class Post(Base):
    __tablename__ = "posts"
    
    id = Column(Integer, primary_key=True, index=True)
    author_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    content = Column(Text, nullable=False)
    attachments = Column(JSON, nullable=True)
    visibility = Column(String(20), default="public")
    likes_count = Column(Integer, default=0)
    comments_count = Column(Integer, default=0)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

class Comment(Base):
    __tablename__ = "comments"
    
    id = Column(Integer, primary_key=True, index=True)
    post_id = Column(Integer, ForeignKey("posts.id"), nullable=False)
    author_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    content = Column(Text, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class Like(Base):
    __tablename__ = "likes"
    
    id = Column(Integer, primary_key=True, index=True)
    post_id = Column(Integer, ForeignKey("posts.id"), nullable=False)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

# Pydantic Models
class PostBase(BaseModel):
    content: str
    attachments: Optional[List[Dict[str, Any]]] = []
    visibility: PostVisibility = PostVisibility.PUBLIC

class PostCreate(PostBase):
    pass

class PostUpdate(BaseModel):
    content: Optional[str] = None
    visibility: Optional[PostVisibility] = None

class CommentBase(BaseModel):
    content: str

class CommentCreate(CommentBase):
    pass

class CommentResponse(CommentBase):
    id: int
    author_id: int
    author_name: str
    created_at: datetime
    
    class Config:
        from_attributes = True

class PostResponse(PostBase):
    id: int
    author_id: int
    author_name: str
    author_profile_picture: Optional[str] = None
    likes_count: int
    comments_count: int
    is_liked: bool = False
    comments: List[CommentResponse] = []
    created_at: datetime
    
    class Config:
        from_attributes = True

# MongoDB Document Schema
post_schema = {
    "_id": "ObjectId",
    "author_id": "ObjectId",
    "content": "string",
    "attachments": [
        {
            "type": "string",  # image, video, document
            "url": "string",
            "filename": "string",
            "size": "number"
        }
    ],
    "visibility": "string",
    "likes": ["ObjectId"],
    "comments": [
        {
            "id": "ObjectId",
            "author_id": "ObjectId",
            "content": "string",
            "created_at": "date"
        }
    ],
    "created_at": "date",
    "updated_at": "date"
}