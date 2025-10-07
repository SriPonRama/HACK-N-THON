from fastapi import APIRouter, HTTPException, status, Depends
from sqlalchemy.orm import Session
from datetime import timedelta, datetime
from bson import ObjectId
from ..core.database import get_db, get_mongodb
from ..core.security import verify_password, get_password_hash, create_access_token, create_refresh_token, verify_token, get_current_user
from ..core.config import settings
from ..models.user import User, UserCreate, UserLogin, Token, UserResponse, TokenRefresh, UserRole
import re

router = APIRouter()

def validate_university_email(email: str) -> bool:
    """Validate if email belongs to university domain"""
    if settings.UNIVERSITY_DOMAIN:
        return email.endswith(f"@{settings.UNIVERSITY_DOMAIN}")
    return True

def validate_admin_invite(invite_code: str, role: str) -> bool:
    """Validate admin invite code"""
    if role == UserRole.ADMIN:
        return invite_code == settings.ADMIN_INVITE_CODE
    return True

@router.post("/register", response_model=Token)
async def register(user_data: UserCreate, db: Session = Depends(get_db)):
    """Register a new user"""
    
    # Skip university email validation for demo
    # Skip admin invite validation for demo
    
    # Check if user already exists
    if settings.DATABASE_TYPE == "mysql":
        existing_user = db.query(User).filter(User.email == user_data.email).first()
        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered"
            )
        
        # Create new user with minimal required fields
        hashed_password = get_password_hash(user_data.password)
        db_user = User(
            email=user_data.email,
            password_hash=hashed_password,
            role=user_data.role or 'student',
            name=user_data.name,
            batch=getattr(user_data, 'batch', None),
            department=getattr(user_data, 'department', None),
            bio=getattr(user_data, 'bio', None),
            current_company=getattr(user_data, 'current_company', None),
            skills=getattr(user_data, 'skills', []),
            interests=getattr(user_data, 'interests', []),
            verified=True  # Auto-verify for demo
        )
        
        db.add(db_user)
        db.commit()
        db.refresh(db_user)
        
        user_response = UserResponse.from_orm(db_user)
        
    else:  # MongoDB
        mongodb = get_mongodb()
        existing_user = await mongodb.users.find_one({"email": user_data.email})
        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered"
            )
        
        # Create new user document with minimal fields
        hashed_password = get_password_hash(user_data.password)
        user_doc = {
            "email": user_data.email,
            "password_hash": hashed_password,
            "role": getattr(user_data, 'role', 'student'),
            "name": user_data.name,
            "batch": getattr(user_data, 'batch', None),
            "department": getattr(user_data, 'department', None),
            "bio": getattr(user_data, 'bio', None),
            "current_company": getattr(user_data, 'current_company', None),
            "skills": getattr(user_data, 'skills', []),
            "interests": getattr(user_data, 'interests', []),
            "verified": True,  # Auto-verify for demo
            "connections": [],
            "settings": {},
            "created_at": datetime.utcnow()
        }
        
        result = await mongodb.users.insert_one(user_doc)
        user_doc["_id"] = result.inserted_id
        
        user_response = UserResponse(
            id=str(user_doc["_id"]),
            email=user_doc["email"],
            name=user_doc["name"],
            role=user_doc["role"],
            batch=user_doc["batch"],
            department=user_doc["department"],
            bio=user_doc["bio"],
            current_company=user_doc["current_company"],
            skills=user_doc["skills"],
            interests=user_doc["interests"],
            verified=user_doc["verified"],
            created_at=user_doc["created_at"]
        )
    
    # Create tokens
    token_data = {
        "sub": str(user_response.id),
        "email": user_response.email,
        "role": user_response.role
    }
    
    access_token = create_access_token(token_data)
    refresh_token = create_refresh_token(token_data)
    
    return Token(
        access_token=access_token,
        refresh_token=refresh_token,
        user=user_response
    )

@router.post("/login", response_model=Token)
async def login(user_credentials: UserLogin, db: Session = Depends(get_db)):
    """Login user"""
    
    if settings.DATABASE_TYPE == "mysql":
        user = db.query(User).filter(User.email == user_credentials.email).first()
        if not user or not verify_password(user_credentials.password, user.password_hash):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Incorrect email or password"
            )
        
        user_response = UserResponse.from_orm(user)
        
    else:  # MongoDB
        mongodb = get_mongodb()
        user = await mongodb.users.find_one({"email": user_credentials.email})
        if not user or not verify_password(user_credentials.password, user["password_hash"]):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Incorrect email or password"
            )
        
        user_response = UserResponse(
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
    
    # Create tokens
    token_data = {
        "sub": str(user_response.id),
        "email": user_response.email,
        "role": user_response.role
    }
    
    access_token = create_access_token(token_data)
    refresh_token = create_refresh_token(token_data)
    
    return Token(
        access_token=access_token,
        refresh_token=refresh_token,
        user=user_response
    )

@router.post("/refresh", response_model=dict)
async def refresh_token(token_data: TokenRefresh):
    """Refresh access token"""
    
    payload = verify_token(token_data.refresh_token)
    
    if payload.get("type") != "refresh":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token type"
        )
    
    # Create new access token
    new_token_data = {
        "sub": payload.get("sub"),
        "email": payload.get("email"),
        "role": payload.get("role")
    }
    
    access_token = create_access_token(new_token_data)
    
    return {
        "access_token": access_token,
        "token_type": "bearer"
    }

@router.get("/me", response_model=UserResponse)
async def get_current_user_profile(current_user: dict = Depends(get_current_user)):
    """Get current user profile"""
    
    if settings.DATABASE_TYPE == "mysql":
        db = next(get_db())
        user = db.query(User).filter(User.id == current_user["id"]).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")
        return UserResponse.from_orm(user)
        
    else:  # MongoDB
        mongodb = get_mongodb()
        user = await mongodb.users.find_one({"_id": ObjectId(current_user["id"])})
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