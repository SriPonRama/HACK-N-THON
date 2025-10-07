from fastapi import APIRouter, HTTPException, status, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import datetime
from bson import ObjectId
from ..core.database import get_db, get_mongodb
from ..core.security import get_current_user
from ..core.config import settings
from ..models.post import Post, PostCreate, PostUpdate, PostResponse, CommentCreate, CommentResponse

router = APIRouter()

@router.post("/", response_model=PostResponse)
async def create_post(
    post_data: PostCreate,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a new post"""
    
    if settings.DATABASE_TYPE == "mysql":
        post = Post(
            author_id=current_user["id"],
            content=post_data.content,
            attachments=post_data.attachments,
            visibility=post_data.visibility
        )
        
        db.add(post)
        db.commit()
        db.refresh(post)
        
        # Get author info
        from ..models.user import User
        author = db.query(User).filter(User.id == post.author_id).first()
        
        return PostResponse(
            id=post.id,
            author_id=post.author_id,
            author_name=author.name,
            author_profile_picture=author.profile_picture,
            content=post.content,
            attachments=post.attachments or [],
            visibility=post.visibility,
            likes_count=0,
            comments_count=0,
            is_liked=False,
            comments=[],
            created_at=post.created_at
        )
        
    else:  # MongoDB
        mongodb = get_mongodb()
        post_doc = {
            "author_id": ObjectId(current_user["id"]),
            "content": post_data.content,
            "attachments": post_data.attachments or [],
            "visibility": post_data.visibility,
            "likes": [],
            "comments": [],
            "created_at": datetime.utcnow()
        }
        
        result = await mongodb.posts.insert_one(post_doc)
        
        # Get author info
        author = await mongodb.users.find_one({"_id": ObjectId(current_user["id"])})
        
        return PostResponse(
            id=str(result.inserted_id),
            author_id=current_user["id"],
            author_name=author["name"],
            author_profile_picture=author.get("profile_picture"),
            content=post_data.content,
            attachments=post_data.attachments or [],
            visibility=post_data.visibility,
            likes_count=0,
            comments_count=0,
            is_liked=False,
            comments=[],
            created_at=post_doc["created_at"]
        )

@router.get("/feed", response_model=List[PostResponse])
async def get_feed(
    limit: int = Query(20, le=50),
    offset: int = Query(0),
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get personalized feed"""
    
    if settings.DATABASE_TYPE == "mysql":
        from ..models.user import User
        from ..models.post import Comment, Like
        
        # Get posts from connections and public posts
        posts = db.query(Post).filter(
            (Post.visibility == "public") | 
            (Post.author_id == current_user["id"])
        ).order_by(Post.created_at.desc()).offset(offset).limit(limit).all()
        
        feed = []
        for post in posts:
            author = db.query(User).filter(User.id == post.author_id).first()
            comments = db.query(Comment).filter(Comment.post_id == post.id).limit(3).all()
            likes_count = db.query(Like).filter(Like.post_id == post.id).count()
            is_liked = db.query(Like).filter(
                Like.post_id == post.id,
                Like.user_id == current_user["id"]
            ).first() is not None
            
            comment_responses = []
            for comment in comments:
                comment_author = db.query(User).filter(User.id == comment.author_id).first()
                comment_responses.append(CommentResponse(
                    id=comment.id,
                    author_id=comment.author_id,
                    author_name=comment_author.name,
                    content=comment.content,
                    created_at=comment.created_at
                ))
            
            feed.append(PostResponse(
                id=post.id,
                author_id=post.author_id,
                author_name=author.name,
                author_profile_picture=author.profile_picture,
                content=post.content,
                attachments=post.attachments or [],
                visibility=post.visibility,
                likes_count=likes_count,
                comments_count=len(comments),
                is_liked=is_liked,
                comments=comment_responses,
                created_at=post.created_at
            ))
        
        return feed
        
    else:  # MongoDB
        mongodb = get_mongodb()
        
        # Get posts with author info
        pipeline = [
            {"$match": {
                "$or": [
                    {"visibility": "public"},
                    {"author_id": ObjectId(current_user["id"])}
                ]
            }},
            {"$sort": {"created_at": -1}},
            {"$skip": offset},
            {"$limit": limit},
            {"$lookup": {
                "from": "users",
                "localField": "author_id",
                "foreignField": "_id",
                "as": "author"
            }},
            {"$unwind": "$author"}
        ]
        
        posts = await mongodb.posts.aggregate(pipeline).to_list(length=limit)
        
        feed = []
        for post in posts:
            is_liked = ObjectId(current_user["id"]) in post.get("likes", [])
            comments = post.get("comments", [])[:3]  # Get first 3 comments
            
            # Get comment authors
            comment_responses = []
            for comment in comments:
                comment_author = await mongodb.users.find_one({"_id": comment["author_id"]})
                comment_responses.append(CommentResponse(
                    id=str(comment["_id"]),
                    author_id=str(comment["author_id"]),
                    author_name=comment_author["name"],
                    content=comment["content"],
                    created_at=comment["created_at"]
                ))
            
            feed.append(PostResponse(
                id=str(post["_id"]),
                author_id=str(post["author_id"]),
                author_name=post["author"]["name"],
                author_profile_picture=post["author"].get("profile_picture"),
                content=post["content"],
                attachments=post.get("attachments", []),
                visibility=post["visibility"],
                likes_count=len(post.get("likes", [])),
                comments_count=len(post.get("comments", [])),
                is_liked=is_liked,
                comments=comment_responses,
                created_at=post["created_at"]
            ))
        
        return feed

@router.post("/{post_id}/like")
async def toggle_like(
    post_id: str,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Toggle like on a post"""
    
    if settings.DATABASE_TYPE == "mysql":
        from ..models.post import Like
        
        existing_like = db.query(Like).filter(
            Like.post_id == post_id,
            Like.user_id == current_user["id"]
        ).first()
        
        if existing_like:
            db.delete(existing_like)
            action = "unliked"
        else:
            like = Like(post_id=post_id, user_id=current_user["id"])
            db.add(like)
            action = "liked"
        
        db.commit()
        
    else:  # MongoDB
        mongodb = get_mongodb()
        user_id = ObjectId(current_user["id"])
        
        post = await mongodb.posts.find_one({"_id": ObjectId(post_id)})
        if not post:
            raise HTTPException(status_code=404, detail="Post not found")
        
        likes = post.get("likes", [])
        
        if user_id in likes:
            await mongodb.posts.update_one(
                {"_id": ObjectId(post_id)},
                {"$pull": {"likes": user_id}}
            )
            action = "unliked"
        else:
            await mongodb.posts.update_one(
                {"_id": ObjectId(post_id)},
                {"$push": {"likes": user_id}}
            )
            action = "liked"
    
    return {"message": f"Post {action}"}

@router.post("/{post_id}/comment", response_model=CommentResponse)
async def add_comment(
    post_id: str,
    comment_data: CommentCreate,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Add comment to a post"""
    
    if settings.DATABASE_TYPE == "mysql":
        from ..models.post import Comment
        from ..models.user import User
        
        comment = Comment(
            post_id=post_id,
            author_id=current_user["id"],
            content=comment_data.content
        )
        
        db.add(comment)
        db.commit()
        db.refresh(comment)
        
        author = db.query(User).filter(User.id == comment.author_id).first()
        
        return CommentResponse(
            id=comment.id,
            author_id=comment.author_id,
            author_name=author.name,
            content=comment.content,
            created_at=comment.created_at
        )
        
    else:  # MongoDB
        mongodb = get_mongodb()
        
        comment_doc = {
            "_id": ObjectId(),
            "author_id": ObjectId(current_user["id"]),
            "content": comment_data.content,
            "created_at": datetime.utcnow()
        }
        
        await mongodb.posts.update_one(
            {"_id": ObjectId(post_id)},
            {"$push": {"comments": comment_doc}}
        )
        
        author = await mongodb.users.find_one({"_id": ObjectId(current_user["id"])})
        
        return CommentResponse(
            id=str(comment_doc["_id"]),
            author_id=current_user["id"],
            author_name=author["name"],
            content=comment_data.content,
            created_at=comment_doc["created_at"]
        )

@router.delete("/{post_id}")
async def delete_post(
    post_id: str,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete a post"""
    
    if settings.DATABASE_TYPE == "mysql":
        post = db.query(Post).filter(Post.id == post_id).first()
        if not post:
            raise HTTPException(status_code=404, detail="Post not found")
        
        if post.author_id != current_user["id"] and current_user["role"] != "admin":
            raise HTTPException(status_code=403, detail="Not authorized")
        
        db.delete(post)
        db.commit()
        
    else:  # MongoDB
        mongodb = get_mongodb()
        
        post = await mongodb.posts.find_one({"_id": ObjectId(post_id)})
        if not post:
            raise HTTPException(status_code=404, detail="Post not found")
        
        if str(post["author_id"]) != current_user["id"] and current_user["role"] != "admin":
            raise HTTPException(status_code=403, detail="Not authorized")
        
        await mongodb.posts.delete_one({"_id": ObjectId(post_id)})
    
    return {"message": "Post deleted"}