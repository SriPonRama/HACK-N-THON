from sqlalchemy import create_engine, MetaData
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from motor.motor_asyncio import AsyncIOMotorClient
import redis.asyncio as redis
from .config import settings

# SQL Database
if settings.DATABASE_TYPE == "mysql":
    engine = create_engine(settings.DATABASE_URL)
    SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
    Base = declarative_base()
    
    def get_db():
        db = SessionLocal()
        try:
            yield db
        finally:
            db.close()
else:
    engine = None
    SessionLocal = None
    Base = None
    get_db = None

# MongoDB
mongodb_client = None
mongodb_db = None

# Redis
redis_client = None

async def init_db():
    global mongodb_client, mongodb_db, redis_client
    
    if settings.DATABASE_TYPE == "mongodb":
        mongodb_client = AsyncIOMotorClient(settings.MONGODB_URL)
        mongodb_db = mongodb_client.campusconnect
        
        # Create indexes
        await mongodb_db.users.create_index("email", unique=True)
        await mongodb_db.users.create_index("role")
        await mongodb_db.posts.create_index([("created_at", -1)])
        await mongodb_db.events.create_index([("start_at", 1)])
        await mongodb_db.messages.create_index([("conversation_id", 1), ("created_at", -1)])
    
    # Initialize Redis
    redis_client = redis.from_url(settings.REDIS_URL)

def get_mongodb():
    return mongodb_db

def get_redis():
    return redis_client