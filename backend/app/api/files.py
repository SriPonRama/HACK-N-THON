from fastapi import APIRouter, HTTPException, Depends, UploadFile, File
from sqlalchemy.orm import Session
import os
import uuid
from datetime import datetime
from ..core.database import get_db
from ..core.security import get_current_user
from ..core.config import settings
import aiofiles
from pydantic import BaseModel

router = APIRouter()

class FileResponse(BaseModel):
    id: str
    filename: str
    url: str
    size: int
    content_type: str
    created_at: datetime

ALLOWED_EXTENSIONS = {
    'image': ['jpg', 'jpeg', 'png', 'gif', 'webp'],
    'document': ['pdf', 'doc', 'docx', 'txt', 'rtf'],
    'video': ['mp4', 'avi', 'mov', 'wmv'],
    'audio': ['mp3', 'wav', 'ogg']
}

def get_file_type(filename: str) -> str:
    """Determine file type based on extension"""
    ext = filename.lower().split('.')[-1]
    for file_type, extensions in ALLOWED_EXTENSIONS.items():
        if ext in extensions:
            return file_type
    return 'other'

def is_allowed_file(filename: str) -> bool:
    """Check if file extension is allowed"""
    ext = filename.lower().split('.')[-1]
    all_extensions = []
    for extensions in ALLOWED_EXTENSIONS.values():
        all_extensions.extend(extensions)
    return ext in all_extensions

@router.post("/upload", response_model=FileResponse)
async def upload_file(
    file: UploadFile = File(...),
    current_user: dict = Depends(get_current_user)
):
    """Upload a file"""
    
    # Validate file
    if not file.filename:
        raise HTTPException(status_code=400, detail="No file provided")
    
    if not is_allowed_file(file.filename):
        raise HTTPException(status_code=400, detail="File type not allowed")
    
    # Check file size
    content = await file.read()
    if len(content) > settings.UPLOAD_MAX_SIZE:
        raise HTTPException(status_code=400, detail="File too large")
    
    # Generate unique filename
    file_ext = file.filename.split('.')[-1]
    unique_filename = f"{uuid.uuid4()}.{file_ext}"
    
    if settings.STORAGE_TYPE == "local":
        # Save to local storage
        upload_dir = "uploads"
        os.makedirs(upload_dir, exist_ok=True)
        
        file_path = os.path.join(upload_dir, unique_filename)
        
        async with aiofiles.open(file_path, 'wb') as f:
            await f.write(content)
        
        file_url = f"/uploads/{unique_filename}"
        
    else:
        # Save to AWS S3 (implementation needed)
        import boto3
        from botocore.exceptions import ClientError
        
        s3_client = boto3.client(
            's3',
            aws_access_key_id=settings.AWS_ACCESS_KEY_ID,
            aws_secret_access_key=settings.AWS_SECRET_ACCESS_KEY,
            region_name=settings.AWS_REGION
        )
        
        try:
            s3_client.put_object(
                Bucket=settings.AWS_BUCKET_NAME,
                Key=unique_filename,
                Body=content,
                ContentType=file.content_type
            )
            
            file_url = f"https://{settings.AWS_BUCKET_NAME}.s3.{settings.AWS_REGION}.amazonaws.com/{unique_filename}"
            
        except ClientError as e:
            raise HTTPException(status_code=500, detail="Failed to upload file")
    
    # Save file record to database
    if settings.DATABASE_TYPE == "mysql":
        # Implementation for MySQL
        pass
    else:
        # MongoDB
        from ..core.database import get_mongodb
        from bson import ObjectId
        
        mongodb = get_mongodb()
        
        file_doc = {
            "user_id": ObjectId(current_user["id"]),
            "filename": file.filename,
            "unique_filename": unique_filename,
            "url": file_url,
            "size": len(content),
            "content_type": file.content_type,
            "file_type": get_file_type(file.filename),
            "created_at": datetime.utcnow()
        }
        
        result = await mongodb.files.insert_one(file_doc)
        
        return FileResponse(
            id=str(result.inserted_id),
            filename=file.filename,
            url=file_url,
            size=len(content),
            content_type=file.content_type,
            created_at=file_doc["created_at"]
        )

@router.get("/my-files")
async def get_user_files(
    file_type: str = None,
    current_user: dict = Depends(get_current_user)
):
    """Get user's uploaded files"""
    
    if settings.DATABASE_TYPE == "mysql":
        # Implementation for MySQL
        return []
    else:
        # MongoDB
        from ..core.database import get_mongodb
        from bson import ObjectId
        
        mongodb = get_mongodb()
        
        filter_query = {"user_id": ObjectId(current_user["id"])}
        if file_type:
            filter_query["file_type"] = file_type
        
        files = await mongodb.files.find(filter_query).sort("created_at", -1).to_list(length=50)
        
        return [
            FileResponse(
                id=str(file["_id"]),
                filename=file["filename"],
                url=file["url"],
                size=file["size"],
                content_type=file["content_type"],
                created_at=file["created_at"]
            )
            for file in files
        ]

@router.delete("/{file_id}")
async def delete_file(
    file_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Delete a file"""
    
    if settings.DATABASE_TYPE == "mysql":
        # Implementation for MySQL
        pass
    else:
        # MongoDB
        from ..core.database import get_mongodb
        from bson import ObjectId
        
        mongodb = get_mongodb()
        
        file_doc = await mongodb.files.find_one({
            "_id": ObjectId(file_id),
            "user_id": ObjectId(current_user["id"])
        })
        
        if not file_doc:
            raise HTTPException(status_code=404, detail="File not found")
        
        # Delete from storage
        if settings.STORAGE_TYPE == "local":
            file_path = os.path.join("uploads", file_doc["unique_filename"])
            if os.path.exists(file_path):
                os.remove(file_path)
        else:
            # Delete from S3
            import boto3
            s3_client = boto3.client(
                's3',
                aws_access_key_id=settings.AWS_ACCESS_KEY_ID,
                aws_secret_access_key=settings.AWS_SECRET_ACCESS_KEY,
                region_name=settings.AWS_REGION
            )
            
            try:
                s3_client.delete_object(
                    Bucket=settings.AWS_BUCKET_NAME,
                    Key=file_doc["unique_filename"]
                )
            except Exception:
                pass  # Continue even if S3 deletion fails
        
        # Delete from database
        await mongodb.files.delete_one({"_id": ObjectId(file_id)})
        
        return {"message": "File deleted successfully"}