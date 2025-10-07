#!/usr/bin/env python3
"""Create a test user for login testing"""

import asyncio
from app.core.database import init_db, get_mongodb
from app.core.security import get_password_hash
from app.core.config import settings
from datetime import datetime

async def create_test_user():
    await init_db()
    
    if settings.DATABASE_TYPE == "mongodb":
        mongodb = get_mongodb()
        
        # Check if user exists
        existing = await mongodb.users.find_one({"email": "test@university.edu"})
        if existing:
            print("Test user already exists")
            return
            
        # Create test user
        user_doc = {
            "email": "test@university.edu",
            "password_hash": get_password_hash("password123"),
            "role": "student",
            "name": "Test User",
            "batch": "2024",
            "department": "Computer Science",
            "bio": "Test user for demo",
            "current_company": None,
            "skills": ["Python", "JavaScript"],
            "interests": ["AI", "Web Development"],
            "verified": True,
            "connections": [],
            "settings": {},
            "created_at": datetime.utcnow()
        }
        
        result = await mongodb.users.insert_one(user_doc)
        print(f"Created test user with ID: {result.inserted_id}")
        print("Login with: test@university.edu / password123")
    
    else:
        print("MySQL setup not implemented in this script")

if __name__ == "__main__":
    asyncio.run(create_test_user())