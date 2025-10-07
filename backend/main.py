from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from contextlib import asynccontextmanager
import os
from decouple import config

from app.core.database import init_db
from app.api.simple_auth import router as auth_router
from app.api.users import router as users_router
from app.api.posts import router as posts_router
from app.api.events import router as events_router
from app.api.messages import router as messages_router
from app.api.mentorship import router as mentorship_router
from app.api.admin import router as admin_router
from app.api.files import router as files_router
from app.services.websocket import ConnectionManager

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    await init_db()
    yield
    # Shutdown
    pass

app = FastAPI(
    title="CampusConnect API",
    description="Campus Social Network API",
    version="1.0.0",
    lifespan=lifespan
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Static files
os.makedirs("uploads", exist_ok=True)
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

# WebSocket manager
manager = ConnectionManager()

# API routes
app.include_router(auth_router, prefix="/api/v1/auth", tags=["auth"])
app.include_router(users_router, prefix="/api/v1/users", tags=["users"])
app.include_router(posts_router, prefix="/api/v1/posts", tags=["posts"])
app.include_router(events_router, prefix="/api/v1/events", tags=["events"])
app.include_router(messages_router, prefix="/api/v1/messages", tags=["messages"])
app.include_router(mentorship_router, prefix="/api/v1/mentorship", tags=["mentorship"])
app.include_router(admin_router, prefix="/api/v1/admin", tags=["admin"])
app.include_router(files_router, prefix="/api/v1/files", tags=["files"])

@app.websocket("/ws/{user_id}")
async def websocket_endpoint(websocket: WebSocket, user_id: str):
    await manager.connect(websocket, user_id)
    try:
        while True:
            data = await websocket.receive_json()
            await manager.handle_message(data, user_id)
    except WebSocketDisconnect:
        manager.disconnect(user_id)

@app.get("/")
async def root():
    return {"message": "CampusConnect API is running"}

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)