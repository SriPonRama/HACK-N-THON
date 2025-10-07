# CampusConnect Deployment Guide

## Quick Start (Development)

### Using Docker Compose

1. **Clone and setup environment**
```bash
git clone <repository-url>
cd campusconnect
cp .env.example .env
# Edit .env with your configuration
```

2. **Start all services**
```bash
docker-compose up -d
```

3. **Access the application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Documentation: http://localhost:8000/docs

### Manual Setup

#### Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

#### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

#### Mobile Setup
```bash
cd mobile
flutter pub get
flutter run
```

## Production Deployment

### Prerequisites
- Docker & Docker Compose
- Kubernetes cluster (optional)
- Domain name and SSL certificates
- Database (MySQL/MongoDB)
- Redis instance
- AWS S3 bucket (for file storage)

### Environment Configuration

Create production `.env` file:
```env
# Database
DATABASE_TYPE=mysql
DATABASE_URL=mysql://user:password@db-host:3306/campusconnect

# Security
JWT_SECRET=your-super-secure-jwt-secret-key
CORS_ORIGINS=["https://campusconnect.yourdomain.com"]

# File Storage
STORAGE_TYPE=s3
AWS_ACCESS_KEY_ID=your-aws-key
AWS_SECRET_ACCESS_KEY=your-aws-secret
AWS_BUCKET_NAME=campusconnect-files
AWS_REGION=us-east-1

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=noreply@yourdomain.com
SMTP_PASSWORD=your-app-password

# Push Notifications
FCM_SERVER_KEY=your-fcm-server-key

# University Settings
UNIVERSITY_NAME=Your University
UNIVERSITY_DOMAIN=youruniversity.edu
ADMIN_INVITE_CODE=SECURE_ADMIN_CODE_2024
```

### Docker Production Deployment

1. **Build production images**
```bash
# Backend
cd backend
docker build -t campusconnect-backend:prod .

# Frontend
cd frontend
docker build -t campusconnect-frontend:prod .
```

2. **Deploy with Docker Compose**
```bash
docker-compose -f docker-compose.prod.yml up -d
```

### Kubernetes Deployment

1. **Create namespace**
```bash
kubectl create namespace campusconnect
```

2. **Create secrets**
```bash
kubectl create secret generic campusconnect-secrets \
  --from-literal=database-url="mysql://user:pass@host:3306/db" \
  --from-literal=jwt-secret="your-jwt-secret" \
  -n campusconnect
```

3. **Deploy services**
```bash
kubectl apply -f deployment/kubernetes/ -n campusconnect
```

### Database Setup

#### MySQL
```sql
CREATE DATABASE campusconnect;
CREATE USER 'campusconnect'@'%' IDENTIFIED BY 'secure_password';
GRANT ALL PRIVILEGES ON campusconnect.* TO 'campusconnect'@'%';
FLUSH PRIVILEGES;
```

#### MongoDB
```javascript
use campusconnect
db.createUser({
  user: "campusconnect",
  pwd: "secure_password",
  roles: [{ role: "readWrite", db: "campusconnect" }]
})
```

### SSL/TLS Configuration

#### Using Let's Encrypt with Nginx
```nginx
server {
    listen 80;
    server_name campusconnect.yourdomain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name campusconnect.yourdomain.com;
    
    ssl_certificate /etc/letsencrypt/live/campusconnect.yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/campusconnect.yourdomain.com/privkey.pem;
    
    location / {
        proxy_pass http://frontend:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
    
    location /api/ {
        proxy_pass http://backend:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
    
    location /ws {
        proxy_pass http://backend:8000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}
```

### Monitoring & Logging

#### Prometheus Configuration
```yaml
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: 'campusconnect-backend'
    static_configs:
      - targets: ['backend:8000']
    metrics_path: /metrics
```

#### Grafana Dashboard
- Import dashboard for FastAPI metrics
- Monitor user registrations, API response times
- Track database connections and performance

### Backup Strategy

#### Database Backup
```bash
# MySQL
mysqldump -u user -p campusconnect > backup_$(date +%Y%m%d).sql

# MongoDB
mongodump --db campusconnect --out backup_$(date +%Y%m%d)
```

#### File Storage Backup
```bash
# S3 sync for backup
aws s3 sync s3://campusconnect-files s3://campusconnect-backup
```

### Security Checklist

- [ ] Use HTTPS everywhere
- [ ] Secure JWT secrets
- [ ] Enable rate limiting
- [ ] Configure CORS properly
- [ ] Use secure database passwords
- [ ] Enable database SSL
- [ ] Configure firewall rules
- [ ] Regular security updates
- [ ] Monitor for vulnerabilities
- [ ] Backup encryption

### Performance Optimization

#### Backend
- Use Redis for caching
- Enable database connection pooling
- Implement API rate limiting
- Use CDN for static files

#### Frontend
- Enable gzip compression
- Use service workers for caching
- Optimize images and assets
- Implement lazy loading

#### Database
- Add proper indexes
- Optimize queries
- Use read replicas
- Regular maintenance

### Troubleshooting

#### Common Issues

1. **Database Connection Failed**
   - Check database credentials
   - Verify network connectivity
   - Check firewall rules

2. **JWT Token Issues**
   - Verify JWT_SECRET configuration
   - Check token expiration settings
   - Validate CORS configuration

3. **File Upload Problems**
   - Check S3 credentials and permissions
   - Verify bucket configuration
   - Check file size limits

4. **WebSocket Connection Issues**
   - Verify proxy configuration
   - Check firewall settings
   - Validate WebSocket endpoint

#### Logs Location
- Backend: `/app/logs/` or container logs
- Frontend: Browser console and server logs
- Database: Database-specific log files
- Nginx: `/var/log/nginx/`

### Scaling

#### Horizontal Scaling
- Use load balancer (Nginx, HAProxy)
- Scale backend pods in Kubernetes
- Use database read replicas
- Implement Redis cluster

#### Vertical Scaling
- Increase container resources
- Optimize database configuration
- Use faster storage (SSD)
- Increase memory allocation

### Maintenance

#### Regular Tasks
- Database backups (daily)
- Security updates (weekly)
- Log rotation (weekly)
- Performance monitoring (continuous)
- SSL certificate renewal (automatic)

#### Health Checks
- API endpoint monitoring
- Database connectivity
- Redis availability
- File storage access
- WebSocket functionality