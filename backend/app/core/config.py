from decouple import config
from typing import List

class Settings:
    # Database
    DATABASE_TYPE: str = config("DATABASE_TYPE", default="mysql")
    DATABASE_URL: str = config("DATABASE_URL", default="mysql://root:password@localhost:3306/campusconnect")
    MONGODB_URL: str = config("MONGODB_URL", default="mongodb://localhost:27017/campusconnect")
    
    # JWT
    JWT_SECRET: str = config("JWT_SECRET", default="dev-secret-key")
    JWT_ALGORITHM: str = config("JWT_ALGORITHM", default="HS256")
    ACCESS_TOKEN_EXPIRE_MINUTES: int = config("ACCESS_TOKEN_EXPIRE_MINUTES", default=30, cast=int)
    REFRESH_TOKEN_EXPIRE_DAYS: int = config("REFRESH_TOKEN_EXPIRE_DAYS", default=7, cast=int)
    
    # OAuth2
    GOOGLE_CLIENT_ID: str = config("GOOGLE_CLIENT_ID", default="")
    GOOGLE_CLIENT_SECRET: str = config("GOOGLE_CLIENT_SECRET", default="")
    
    # Redis
    REDIS_URL: str = config("REDIS_URL", default="redis://localhost:6379")
    
    # File Storage
    STORAGE_TYPE: str = config("STORAGE_TYPE", default="local")
    AWS_ACCESS_KEY_ID: str = config("AWS_ACCESS_KEY_ID", default="")
    AWS_SECRET_ACCESS_KEY: str = config("AWS_SECRET_ACCESS_KEY", default="")
    AWS_BUCKET_NAME: str = config("AWS_BUCKET_NAME", default="campusconnect-files")
    AWS_REGION: str = config("AWS_REGION", default="us-east-1")
    
    # Email
    SMTP_HOST: str = config("SMTP_HOST", default="smtp.gmail.com")
    SMTP_PORT: int = config("SMTP_PORT", default=587, cast=int)
    SMTP_USER: str = config("SMTP_USER", default="")
    SMTP_PASSWORD: str = config("SMTP_PASSWORD", default="")
    
    # Push Notifications
    FCM_SERVER_KEY: str = config("FCM_SERVER_KEY", default="")
    
    # Application
    DEBUG: bool = config("DEBUG", default=True, cast=bool)
    CORS_ORIGINS: List[str] = config("CORS_ORIGINS", default="http://localhost:3000", cast=lambda v: v.split(","))
    UPLOAD_MAX_SIZE: int = config("UPLOAD_MAX_SIZE", default=10485760, cast=int)
    
    # University
    UNIVERSITY_NAME: str = config("UNIVERSITY_NAME", default="Your University")
    UNIVERSITY_DOMAIN: str = config("UNIVERSITY_DOMAIN", default="university.edu")
    ADMIN_INVITE_CODE: str = config("ADMIN_INVITE_CODE", default="ADMIN2024")

settings = Settings()