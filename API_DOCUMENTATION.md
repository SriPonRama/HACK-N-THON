# CampusConnect API Documentation

## Base URL
- Development: `http://localhost:8000/api/v1`
- Production: `https://api.campusconnect.edu/api/v1`

## Authentication
All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <access_token>
```

## Response Format
All API responses follow this format:
```json
{
  "success": true,
  "data": {...},
  "message": "Success message"
}
```

Error responses:
```json
{
  "success": false,
  "detail": "Error message",
  "status_code": 400
}
```

## Authentication Endpoints

### Register User
**POST** `/auth/register`

Register a new user account.

**Request Body:**
```json
{
  "email": "student@university.edu",
  "password": "securepassword",
  "name": "John Doe",
  "role": "student",
  "department": "Computer Science",
  "batch": "2024",
  "invite_code": "ADMIN2024"
}
```

**Response:**
```json
{
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
  "refresh_token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
  "token_type": "bearer",
  "user": {
    "id": 1,
    "email": "student@university.edu",
    "name": "John Doe",
    "role": "student",
    "verified": false,
    "created_at": "2024-01-01T00:00:00Z"
  }
}
```

### Login User
**POST** `/auth/login`

Authenticate user and get access token.

**Request Body:**
```json
{
  "email": "student@university.edu",
  "password": "securepassword"
}
```

### Get Current User
**GET** `/auth/me`

Get current authenticated user profile.

**Headers:** `Authorization: Bearer <token>`

## User Management

### Search Users
**GET** `/users/search`

Search for users with filters.

**Query Parameters:**
- `q` (string): Search query
- `role` (string): Filter by role (student, faculty, alumni, admin)
- `department` (string): Filter by department
- `skills` (string): Comma-separated skills
- `limit` (int): Results limit (default: 20, max: 100)
- `offset` (int): Results offset (default: 0)

**Example:**
```
GET /users/search?q=john&role=student&department=Computer Science&limit=10
```

### Get User Profile
**GET** `/users/{user_id}`

Get specific user's profile.

### Update User Profile
**PUT** `/users/{user_id}`

Update user profile (own profile or admin).

**Request Body:**
```json
{
  "name": "Updated Name",
  "bio": "Updated bio",
  "skills": ["Python", "JavaScript", "React"],
  "current_company": "Tech Corp"
}
```

### Send Connection Request
**POST** `/users/connections/request`

Send connection request to another user.

**Request Body:**
```json
{
  "to_user_id": "123"
}
```

### Respond to Connection
**POST** `/users/connections/respond`

Accept or reject connection request.

**Request Body:**
```json
{
  "request_id": "456",
  "action": "accept"
}
```

## Posts & Feed

### Create Post
**POST** `/posts`

Create a new post.

**Request Body:**
```json
{
  "content": "This is my post content",
  "attachments": [
    {
      "type": "image",
      "url": "/uploads/image.jpg",
      "filename": "image.jpg"
    }
  ],
  "visibility": "public"
}
```

### Get Feed
**GET** `/posts/feed`

Get personalized feed.

**Query Parameters:**
- `limit` (int): Number of posts (default: 20, max: 50)
- `offset` (int): Offset for pagination

### Like Post
**POST** `/posts/{post_id}/like`

Toggle like on a post.

### Add Comment
**POST** `/posts/{post_id}/comment`

Add comment to a post.

**Request Body:**
```json
{
  "content": "Great post!"
}
```

## Events

### Create Event
**POST** `/events`

Create a new event.

**Request Body:**
```json
{
  "title": "Tech Talk 2024",
  "description": "Annual technology conference",
  "event_type": "academic",
  "start_at": "2024-06-15T10:00:00Z",
  "end_at": "2024-06-15T17:00:00Z",
  "venue": "Main Auditorium",
  "virtual_link": "https://zoom.us/j/123456789",
  "capacity": 200,
  "tags": ["technology", "conference", "networking"],
  "registration_required": true
}
```

### Get Events
**GET** `/events`

Get list of events with filters.

**Query Parameters:**
- `event_type` (string): Filter by event type
- `tag` (string): Filter by tag
- `from_date` (datetime): Start date filter
- `to_date` (datetime): End date filter
- `query` (string): Search query
- `limit` (int): Results limit
- `offset` (int): Results offset

### RSVP to Event
**POST** `/events/{event_id}/rsvp`

RSVP to an event.

**Request Body:**
```json
{
  "status": "attending"
}
```

**Status options:** `attending`, `maybe`, `not_attending`

### Add Event Feedback
**POST** `/events/{event_id}/feedback`

Add feedback after attending an event.

**Request Body:**
```json
{
  "rating": 5,
  "comments": "Great event, very informative!"
}
```

## Messaging

### Get Conversations
**GET** `/messages/conversations`

Get user's conversations list.

### Get Messages
**GET** `/messages/conversations/{conversation_id}/messages`

Get messages in a conversation.

**Query Parameters:**
- `limit` (int): Number of messages (default: 50, max: 100)
- `offset` (int): Offset for pagination

### Send Message
**POST** `/messages/send`

Send a message.

**Request Body:**
```json
{
  "content": "Hello, how are you?",
  "receiver_id": "123",
  "conversation_id": "456"
}
```

## Mentorship

### Request Mentorship
**POST** `/mentorship/request`

Request mentorship from a mentor.

**Request Body:**
```json
{
  "mentor_id": "123",
  "topics": ["Career Guidance", "Technical Skills"],
  "message": "I would like guidance on my career path"
}
```

### Get Mentorship Requests
**GET** `/mentorship/requests`

Get mentorship requests (sent or received).

**Query Parameters:**
- `type` (string): `received` or `sent`

### Update Mentorship Status
**PATCH** `/mentorship/{mentorship_id}`

Accept or reject mentorship request.

**Request Body:**
```json
{
  "status": "accepted"
}
```

### Get Mentor Recommendations
**GET** `/mentorship/matches`

Get recommended mentors based on skills.

**Query Parameters:**
- `skills` (string): Comma-separated skills

## File Management

### Upload File
**POST** `/files/upload`

Upload a file.

**Request:** Multipart form data with file

**Response:**
```json
{
  "id": "file123",
  "filename": "document.pdf",
  "url": "/uploads/unique-filename.pdf",
  "size": 1024000,
  "content_type": "application/pdf",
  "created_at": "2024-01-01T00:00:00Z"
}
```

### Get User Files
**GET** `/files/my-files`

Get user's uploaded files.

**Query Parameters:**
- `file_type` (string): Filter by file type (image, document, video, audio)

### Delete File
**DELETE** `/files/{file_id}`

Delete a file.

## Admin Endpoints

### Get All Users
**GET** `/admin/users`

Get all users for management (admin only).

**Query Parameters:**
- `role` (string): Filter by role
- `verified` (boolean): Filter by verification status
- `limit` (int): Results limit
- `offset` (int): Results offset

### Verify User
**PATCH** `/admin/users/{user_id}/verify`

Verify a user account (admin only).

### Delete User
**DELETE** `/admin/users/{user_id}`

Delete a user account (admin only).

### Get Analytics
**GET** `/admin/analytics`

Get platform analytics (admin only).

**Query Parameters:**
- `from_date` (datetime): Start date for analytics
- `to_date` (datetime): End date for analytics

**Response:**
```json
{
  "total_users": 1500,
  "active_users": 450,
  "total_events": 25,
  "total_posts": 890,
  "user_growth": [
    {"date": "2024-01-01", "count": 100},
    {"date": "2024-01-02", "count": 105}
  ],
  "engagement_metrics": {
    "posts_per_user": 2.5,
    "events_per_week": 6,
    "active_percentage": 30
  }
}
```

### Create Announcement
**POST** `/admin/announcements`

Create platform-wide announcement (admin only).

**Request Body:**
```json
{
  "title": "System Maintenance",
  "content": "The platform will be under maintenance on...",
  "target_roles": ["student", "faculty"]
}
```

## WebSocket Events

Connect to: `ws://localhost:8000/ws/{user_id}`

### Message Types

#### Join Conversation
```json
{
  "type": "join_conversation",
  "conversation_id": "123"
}
```

#### Send Message
```json
{
  "type": "send_message",
  "conversation_id": "123",
  "content": "Hello!"
}
```

#### Typing Indicator
```json
{
  "type": "typing",
  "conversation_id": "123",
  "is_typing": true
}
```

### Received Events

#### New Message
```json
{
  "type": "new_message",
  "conversation_id": "123",
  "message": {
    "id": "msg456",
    "sender_id": "789",
    "sender_name": "John Doe",
    "content": "Hello!",
    "created_at": "2024-01-01T00:00:00Z"
  }
}
```

#### Notification
```json
{
  "type": "notification",
  "data": {
    "title": "New Connection Request",
    "message": "John Doe wants to connect with you",
    "type": "connection_request"
  }
}
```

## Error Codes

- `400` - Bad Request: Invalid input data
- `401` - Unauthorized: Invalid or missing token
- `403` - Forbidden: Insufficient permissions
- `404` - Not Found: Resource not found
- `422` - Validation Error: Input validation failed
- `429` - Too Many Requests: Rate limit exceeded
- `500` - Internal Server Error: Server error

## Rate Limits

- Authentication endpoints: 5 requests per minute
- General API endpoints: 100 requests per minute
- File upload: 10 requests per minute
- WebSocket connections: 1 per user

## Pagination

Most list endpoints support pagination:
- `limit`: Number of items per page (default varies by endpoint)
- `offset`: Number of items to skip

Response includes pagination metadata:
```json
{
  "data": [...],
  "pagination": {
    "total": 150,
    "limit": 20,
    "offset": 0,
    "has_next": true
  }
}
```