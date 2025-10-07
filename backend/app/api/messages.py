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

class MessageCreate(BaseModel):
    content: str
    receiver_id: Optional[str] = None
    conversation_id: Optional[str] = None

class MessageResponse(BaseModel):
    id: str
    sender_id: str
    sender_name: str
    content: str
    conversation_id: str
    created_at: datetime
    read_at: Optional[datetime] = None

class ConversationResponse(BaseModel):
    id: str
    participants: List[dict]
    last_message: Optional[MessageResponse] = None
    unread_count: int = 0
    created_at: datetime

@router.get("/conversations", response_model=List[ConversationResponse])
async def get_conversations(
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get user's conversations"""
    
    if settings.DATABASE_TYPE == "mysql":
        # Implementation for MySQL
        return []
        
    else:  # MongoDB
        mongodb = get_mongodb()
        
        # Find conversations where user is a participant
        conversations = await mongodb.conversations.find({
            "participants": ObjectId(current_user["id"])
        }).sort("updated_at", -1).to_list(length=50)
        
        result = []
        for conv in conversations:
            # Get participant details
            participants = []
            for p_id in conv["participants"]:
                if str(p_id) != current_user["id"]:
                    user = await mongodb.users.find_one({"_id": p_id})
                    if user:
                        participants.append({
                            "id": str(user["_id"]),
                            "name": user["name"],
                            "profile_picture": user.get("profile_picture")
                        })
            
            # Get last message
            last_message = None
            if conv.get("messages"):
                last_msg = conv["messages"][-1]
                sender = await mongodb.users.find_one({"_id": last_msg["sender_id"]})
                last_message = MessageResponse(
                    id=str(last_msg["_id"]),
                    sender_id=str(last_msg["sender_id"]),
                    sender_name=sender["name"],
                    content=last_msg["content"],
                    conversation_id=str(conv["_id"]),
                    created_at=last_msg["created_at"],
                    read_at=last_msg.get("read_at")
                )
            
            # Count unread messages
            unread_count = 0
            for msg in conv.get("messages", []):
                if str(msg["sender_id"]) != current_user["id"] and not msg.get("read_at"):
                    unread_count += 1
            
            result.append(ConversationResponse(
                id=str(conv["_id"]),
                participants=participants,
                last_message=last_message,
                unread_count=unread_count,
                created_at=conv["created_at"]
            ))
        
        return result

@router.get("/conversations/{conversation_id}/messages", response_model=List[MessageResponse])
async def get_messages(
    conversation_id: str,
    limit: int = Query(50, le=100),
    offset: int = Query(0),
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get messages in a conversation"""
    
    if settings.DATABASE_TYPE == "mysql":
        # Implementation for MySQL
        return []
        
    else:  # MongoDB
        mongodb = get_mongodb()
        
        # Verify user is participant
        conversation = await mongodb.conversations.find_one({
            "_id": ObjectId(conversation_id),
            "participants": ObjectId(current_user["id"])
        })
        
        if not conversation:
            raise HTTPException(status_code=404, detail="Conversation not found")
        
        # Get messages with pagination
        messages = conversation.get("messages", [])
        messages.reverse()  # Latest first
        paginated_messages = messages[offset:offset + limit]
        
        result = []
        for msg in paginated_messages:
            sender = await mongodb.users.find_one({"_id": msg["sender_id"]})
            result.append(MessageResponse(
                id=str(msg["_id"]),
                sender_id=str(msg["sender_id"]),
                sender_name=sender["name"],
                content=msg["content"],
                conversation_id=conversation_id,
                created_at=msg["created_at"],
                read_at=msg.get("read_at")
            ))
        
        # Mark messages as read
        await mongodb.conversations.update_one(
            {"_id": ObjectId(conversation_id)},
            {
                "$set": {
                    "messages.$[elem].read_at": datetime.utcnow()
                }
            },
            array_filters=[{
                "elem.sender_id": {"$ne": ObjectId(current_user["id"])},
                "elem.read_at": {"$exists": False}
            }]
        )
        
        return result

@router.post("/send", response_model=MessageResponse)
async def send_message(
    message_data: MessageCreate,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Send a message"""
    
    if settings.DATABASE_TYPE == "mysql":
        # Implementation for MySQL
        pass
        
    else:  # MongoDB
        mongodb = get_mongodb()
        
        conversation_id = message_data.conversation_id
        
        # If no conversation_id, create new conversation
        if not conversation_id and message_data.receiver_id:
            # Check if conversation already exists
            existing_conv = await mongodb.conversations.find_one({
                "participants": {
                    "$all": [ObjectId(current_user["id"]), ObjectId(message_data.receiver_id)]
                },
                "is_group": False
            })
            
            if existing_conv:
                conversation_id = str(existing_conv["_id"])
            else:
                # Create new conversation
                new_conv = {
                    "participants": [ObjectId(current_user["id"]), ObjectId(message_data.receiver_id)],
                    "is_group": False,
                    "messages": [],
                    "created_at": datetime.utcnow(),
                    "updated_at": datetime.utcnow()
                }
                result = await mongodb.conversations.insert_one(new_conv)
                conversation_id = str(result.inserted_id)
        
        if not conversation_id:
            raise HTTPException(status_code=400, detail="Conversation ID or receiver ID required")
        
        # Create message
        message_doc = {
            "_id": ObjectId(),
            "sender_id": ObjectId(current_user["id"]),
            "content": message_data.content,
            "created_at": datetime.utcnow()
        }
        
        # Add message to conversation
        await mongodb.conversations.update_one(
            {"_id": ObjectId(conversation_id)},
            {
                "$push": {"messages": message_doc},
                "$set": {"updated_at": datetime.utcnow()}
            }
        )
        
        sender = await mongodb.users.find_one({"_id": ObjectId(current_user["id"])})
        
        return MessageResponse(
            id=str(message_doc["_id"]),
            sender_id=current_user["id"],
            sender_name=sender["name"],
            content=message_data.content,
            conversation_id=conversation_id,
            created_at=message_doc["created_at"]
        )