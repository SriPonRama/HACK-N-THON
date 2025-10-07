import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_register_user():
    """Test user registration"""
    response = client.post("/api/v1/auth/register", json={
        "email": "test@university.edu",
        "password": "testpass123",
        "name": "Test User",
        "role": "student",
        "department": "Computer Science",
        "batch": "2024"
    })
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["user"]["email"] == "test@university.edu"

def test_login_user():
    """Test user login"""
    # First register a user
    client.post("/api/v1/auth/register", json={
        "email": "login@university.edu",
        "password": "testpass123",
        "name": "Login User",
        "role": "student"
    })
    
    # Then login
    response = client.post("/api/v1/auth/login", json={
        "email": "login@university.edu",
        "password": "testpass123"
    })
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data

def test_invalid_login():
    """Test login with invalid credentials"""
    response = client.post("/api/v1/auth/login", json={
        "email": "invalid@university.edu",
        "password": "wrongpass"
    })
    assert response.status_code == 401

def test_get_current_user():
    """Test getting current user profile"""
    # Register and login
    register_response = client.post("/api/v1/auth/register", json={
        "email": "profile@university.edu",
        "password": "testpass123",
        "name": "Profile User",
        "role": "faculty"
    })
    token = register_response.json()["access_token"]
    
    # Get profile
    response = client.get("/api/v1/auth/me", headers={
        "Authorization": f"Bearer {token}"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["email"] == "profile@university.edu"
    assert data["role"] == "faculty"