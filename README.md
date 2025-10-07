# CampusConnect - Campus Social Network

A LinkedIn-style social platform for universities with role-based portals for Students, Alumni, Faculty, and Admins.

## Features

- **Role-based Authentication**: JWT + OAuth2 with role-specific dashboards
- **Real-time Messaging**: WebSocket-powered chat and notifications
- **Mentorship System**: AI-powered mentor-mentee matching
- **Event Management**: RSVP, QR check-in, analytics
- **Skill Endorsements**: Professional networking features
- **Admin Analytics**: User management and engagement metrics

## Tech Stack

- **Backend**: FastAPI + SQLAlchemy/Motor
- **Frontend**: React.js + CSS3
- **Mobile**: Flutter
- **Database**: MySQL/MongoDB (configurable)
- **Auth**: JWT + OAuth2
- **Real-time**: WebSockets
- **Storage**: AWS S3/Local
- **Notifications**: FCM + WebPush

## Quick Start

```bash
# Clone and setup
git clone <repo>
cd campusconnect

# Start with Docker
docker-compose up -d

# Or manual setup
cd backend && pip install -r requirements.txt
cd ../frontend && npm install
cd ../mobile && flutter pub get

# Run services
python backend/main.py
npm start --prefix frontend
flutter run mobile/
```

## API Documentation

- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Default Admin

- Email: admin@university.edu
- Password: admin123
- Role: admin

## Environment Setup

Copy `.env.example` to `.env` and configure:

```env
DATABASE_URL=mysql://user:pass@localhost/campusconnect
JWT_SECRET=your-secret-key
AWS_ACCESS_KEY_ID=your-key
AWS_SECRET_ACCESS_KEY=your-secret
```

## Testing

```bash
# Backend tests
cd backend && pytest

# Frontend tests
cd frontend && npm test

# E2E tests
npx cypress run
```

## Deployment

See `deployment/` directory for Kubernetes manifests and CI/CD pipelines.