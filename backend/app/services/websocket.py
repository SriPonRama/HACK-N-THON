from fastapi import WebSocket
from typing import Dict, List
import json
from datetime import datetime
from bson import ObjectId
from ..core.database import get_mongodb

class ConnectionManager:
    def __init__(self):
        self.active_connections: Dict[str, WebSocket] = {}
        self.user_rooms: Dict[str, List[str]] = {}  # user_id -> [room_ids]

    async def connect(self, websocket: WebSocket, user_id: str):
        await websocket.accept()
        self.active_connections[user_id] = websocket
        self.user_rooms[user_id] = []

    def disconnect(self, user_id: str):
        if user_id in self.active_connections:
            del self.active_connections[user_id]
        if user_id in self.user_rooms:
            del self.user_rooms[user_id]

    async def send_personal_message(self, message: dict, user_id: str):
        if user_id in self.active_connections:
            websocket = self.active_connections[user_id]
            try:
                await websocket.send_text(json.dumps(message))
            except:
                self.disconnect(user_id)

    async def broadcast_to_room(self, message: dict, room_id: str):
        for user_id, rooms in self.user_rooms.items():
            if room_id in rooms:
                await self.send_personal_message(message, user_id)

    async def join_room(self, user_id: str, room_id: str):
        if user_id in self.user_rooms:
            if room_id not in self.user_rooms[user_id]:
                self.user_rooms[user_id].append(room_id)

    async def leave_room(self, user_id: str, room_id: str):
        if user_id in self.user_rooms:
            if room_id in self.user_rooms[user_id]:
                self.user_rooms[user_id].remove(room_id)

    async def handle_message(self, data: dict, user_id: str):
        message_type = data.get("type")
        
        if message_type == "join_conversation":
            conversation_id = data.get("conversation_id")
            await self.join_room(user_id, conversation_id)
            
        elif message_type == "leave_conversation":
            conversation_id = data.get("conversation_id")
            await self.leave_room(user_id, conversation_id)
            
        elif message_type == "send_message":
            await self.handle_chat_message(data, user_id)
            
        elif message_type == "typing":
            await self.handle_typing(data, user_id)

    async def handle_chat_message(self, data: dict, user_id: str):
        """Handle real-time chat message"""
        mongodb = get_mongodb()
        
        conversation_id = data.get("conversation_id")
        content = data.get("content")
        
        if not conversation_id or not content:
            return
        
        # Save message to database
        message_doc = {
            "_id": ObjectId(),
            "sender_id": ObjectId(user_id),
            "content": content,
            "created_at": datetime.utcnow()
        }
        
        await mongodb.conversations.update_one(
            {"_id": ObjectId(conversation_id)},
            {
                "$push": {"messages": message_doc},
                "$set": {"updated_at": datetime.utcnow()}
            }
        )
        
        # Get sender info
        sender = await mongodb.users.find_one({"_id": ObjectId(user_id)})
        
        # Broadcast to conversation participants
        response = {
            "type": "new_message",
            "conversation_id": conversation_id,
            "message": {
                "id": str(message_doc["_id"]),
                "sender_id": user_id,
                "sender_name": sender["name"],
                "content": content,
                "created_at": message_doc["created_at"].isoformat()
            }
        }
        
        await self.broadcast_to_room(response, conversation_id)

    async def handle_typing(self, data: dict, user_id: str):
        """Handle typing indicators"""
        conversation_id = data.get("conversation_id")
        is_typing = data.get("is_typing", False)
        
        if not conversation_id:
            return
        
        # Get user info
        mongodb = get_mongodb()
        user = await mongodb.users.find_one({"_id": ObjectId(user_id)})
        
        response = {
            "type": "typing",
            "conversation_id": conversation_id,
            "user_id": user_id,
            "user_name": user["name"],
            "is_typing": is_typing
        }
        
        await self.broadcast_to_room(response, conversation_id)

    async def send_notification(self, user_id: str, notification: dict):
        """Send real-time notification"""
        message = {
            "type": "notification",
            "data": notification
        }
        await self.send_personal_message(message, user_id)