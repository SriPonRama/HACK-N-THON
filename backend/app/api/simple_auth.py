from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import json
import os

router = APIRouter()

# Simple file-based user storage for demo
USERS_FILE = "users.json"

class LoginRequest(BaseModel):
    email: str
    password: str

class RegisterRequest(BaseModel):
    email: str
    password: str
    name: str
    role: str = "student"

def load_users():
    if os.path.exists(USERS_FILE):
        with open(USERS_FILE, 'r') as f:
            return json.load(f)
    return {}

def save_users(users):
    with open(USERS_FILE, 'w') as f:
        json.dump(users, f)

@router.post("/register")
async def register(user_data: RegisterRequest):
    users = load_users()
    
    if user_data.email in users:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    users[user_data.email] = {
        "password": user_data.password,
        "name": user_data.name,
        "role": user_data.role,
        "id": len(users) + 1
    }
    
    save_users(users)
    
    return {
        "access_token": "demo-token",
        "user": {
            "id": users[user_data.email]["id"],
            "email": user_data.email,
            "name": user_data.name,
            "role": user_data.role,
            "verified": True
        }
    }

@router.post("/login")
async def login(credentials: LoginRequest):
    users = load_users()
    
    if credentials.email not in users:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    user = users[credentials.email]
    if user["password"] != credentials.password:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    return {
        "access_token": "demo-token",
        "user": {
            "id": user["id"],
            "email": credentials.email,
            "name": user["name"],
            "role": user["role"],
            "verified": True
        }
    }