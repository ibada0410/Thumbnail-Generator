# Deployment Guide

This guide covers deploying the AI YouTube Thumbnail Generator to production environments.

## Table of Contents
- [Local Deployment](#local-deployment)
- [Docker Deployment](#docker-deployment)
- [Cloud Deployment](#cloud-deployment)
- [CI/CD Pipeline](#cicd-pipeline)
- [Monitoring](#monitoring)

---

## Local Deployment

### Prerequisites
- Python 3.9+
- Node.js 16+
- OpenAI API Key

### Step 1: Clone Repository
```bash
git clone https://github.com/your-repo/thumbnail-generator.git
cd thumbnail-generator
```

### Step 2: Run Setup Script
```bash
# Windows
setup.bat

# macOS/Linux
bash setup.sh
```

### Step 3: Configure Environment
```bash
# Copy and edit environment variables
cp .env.example .env
# Edit .env with your OpenAI API key
```

### Step 4: Start Services

**Terminal 1 - Backend:**
```bash
cd backend
source venv/bin/activate  # Windows: venv\Scripts\activate
python main.py
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Access application at `http://localhost:5173`

---

## Docker Deployment

### Prerequisites
- Docker
- Docker Compose

### Step 1: Copy Environment File
```bash
cp .env.example .env
# Edit .env with your credentials
```

### Step 2: Build and Run
```bash
docker-compose up --build
```

### Step 3: Access Services
- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

### Step 4: Verify Health
```bash
curl http://localhost:8000/health
```

### Useful Docker Commands
```bash
# View logs
docker-compose logs -f

# Restart services
docker-compose restart

# Stop services
docker-compose down

# Remove volumes
docker-compose down -v

# Rebuild specific service
docker-compose up --build backend
```

---

## Cloud Deployment

### Option 1: Render.com (Recommended for Beginners)

#### Deploy Backend
1. Connect GitHub repo to Render
2. Create new Web Service for backend
3. Set build command: `pip install -r requirements.txt`
4. Set start command: `uvicorn main:app --host 0.0.0.0`
5. Add environment variables from `.env`
6. Deploy

#### Deploy Frontend
1. Create new Static Site
2. Connect GitHub repo to frontend folder
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Add `VITE_API_URL` environment variable pointing to backend
6. Deploy

### Option 2: Vercel + Heroku

#### Frontend on Vercel
1. Push code to GitHub
2. Import project on Vercel
3. Set build: `npm run build`
4. Set output: `dist`
5. Add environment: `VITE_API_URL=https://your-backend.herokuapp.com`
6. Deploy

#### Backend on Heroku
```bash
# Install Heroku CLI
npm install -g heroku

# Login to Heroku
heroku login

# Create app
heroku create your-app-name

# Set environment variables
heroku config:set OPENAI_API_KEY=sk-...

# Deploy
git push heroku main
```

### Option 3: AWS (Production-Grade)

#### Architecture
```
CloudFront (CDN)
    └── S3 (Frontend)
    └── API Gateway
        └── Lambda (Backend)
            └── RDS (Optional)
```

#### Steps
1. **Frontend**: Deploy to S3 + CloudFront
   ```bash
   npm run build
   aws s3 sync dist/ s3://your-bucket/
   ```

2. **Backend**: Deploy to Lambda
   - Package Python application
   - Create Lambda Layer with dependencies
   - Configure API Gateway
   - Set environment variables

3. **Storage**: Configure S3 for generated images
   ```bash
   aws s3 mb s3://thumbnails-output --region us-east-1
   ```

### Option 4: DigitalOcean App Platform

1. Connect GitHub repo
2. Create new app
3. Specify services (backend, frontend)
4. Configure environment variables
5. Add domains (optional)
6. Deploy

---

## CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy Thumbnail Generator

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Set up Python
        uses: actions/setup-python@v4
        with:
          python-version: '3.11'
      
      - name: Install backend dependencies
        run: |
          cd backend
          pip install -r requirements.txt
      
      - name: Test backend
        run: |
          cd backend
          pytest tests/
      
      - name: Set up Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install frontend dependencies
        run: |
          cd frontend
          npm ci
      
      - name: Build frontend
        run: |
          cd frontend
          npm run build

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.event_name == 'push' && github.ref == 'refs/heads/main'
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy backend
        run: |
          echo "Deploying to Render/Heroku"
          # Add deployment script
      
      - name: Deploy frontend
        run: |
          echo "Deploying to Vercel"
          # Add deployment script
```

### GitLab CI

Create `.gitlab-ci.yml`:

```yaml
stages:
  - build
  - test
  - deploy

variables:
  PYTHON_VERSION: "3.11"
  NODE_VERSION: "18"

build_backend:
  stage: build
  image: python:3.11
  script:
    - cd backend
    - pip install -r requirements.txt
  artifacts:
    paths:
      - backend/

build_frontend:
  stage: build
  image: node:18
  script:
    - cd frontend
    - npm install
    - npm run build
  artifacts:
    paths:
      - frontend/dist/

test_backend:
  stage: test
  image: python:3.11
  script:
    - cd backend
    - pip install -r requirements.txt
    - pytest

deploy_production:
  stage: deploy
  script:
    - echo "Deploying to production"
  only:
    - main
```

---

## Monitoring

### Application Monitoring

#### Sentry (Error Tracking)
```python
# backend/main.py
import sentry_sdk
from sentry_sdk.integrations.fastapi import FastApiIntegration

sentry_sdk.init(
    dsn="your-sentry-dsn",
    integrations=[FastApiIntegration()]
)
```

#### LogRocket (Frontend)
```javascript
// frontend/src/main.jsx
import LogRocket from 'logrocket';

LogRocket.init('your-app-id');
```

### Performance Monitoring

#### Response Times
```bash
# Log response times
curl -w "Time: %{time_total}s\n" http://localhost:8000/health
```

#### Database Monitoring
```bash
# Monitor database connections
sqlite3 thumbnail_generator.db "SELECT COUNT(*) FROM sqlite_master;"
```

### Infrastructure Monitoring

**CloudWatch (AWS)**
- View logs from Lambda/EC2
- Set up alarms for errors
- Monitor API Gateway metrics

**New Relic**
- Real-time application monitoring
- Performance tracking
- Error alerting

### Health Checks

Recommended setup:
```bash
# Monitor health endpoint every 30 seconds
*/0.5 * * * * * curl -f http://localhost:8000/health || alert
```

---

## Performance Optimization

### Backend
```python
# Add caching
from fastapi_cache import FastAPICache
from fastapi_cache.backends.redis import RedisBackend

# Use Gunicorn for production
gunicorn -w 4 -b 0.0.0.0:8000 main:app
```

### Frontend
```bash
# Enable gzip compression
# Optimize images
# Code splitting
npm run build -- --sourcemap false
```

### Infrastructure
- Use CDN for static files
- Cache API responses
- Compress images on upload
- Use Redis for session storage

---

## Security Checklist

- [x] API keys in environment variables
- [x] HTTPS enabled
- [x] CORS configured
- [x] Input validation
- [x] Rate limiting implemented
- [x] SQL injection prevention
- [x] XSS protection
- [x] Regular dependency updates

---

## Scaling Considerations

### Single Region
- 100-1000 users
- One server instance
- Local file storage

### Multi-Region
- 1000-10,000 users
- Load balancer
- Distributed cache
- Cloud storage (S3)

### Enterprise
- 10,000+ users
- Kubernetes orchestration
- Microservices architecture
- Database replication
- CDN distribution

---

## Rollback Procedures

### Git Rollback
```bash
# Revert last commit
git revert HEAD
git push

# Or reset to specific commit
git reset --hard abc123
git push --force
```

### Docker Rollback
```bash
# Use previous image
docker-compose down
docker rmi current-image
docker-compose up --build
```

### Cloud Rollback
- Check deployment history
- Redeploy previous version
- Update DNS if needed

---

## Troubleshooting

### Service Won't Start
```bash
# Check logs
docker-compose logs backend

# Check ports
lsof -i :8000
netstat -ano | findstr :8000

# Clear and rebuild
docker-compose down -v
docker-compose up --build
```

### High Memory Usage
- Profile application
- Check for memory leaks
- Optimize image processing
- Implement caching

### Slow Image Generation
- Check OpenAI API status
- Increase timeout values
- Consider Stable Diffusion
- Add request queue

---

## Support & Resources

- [Render Docs](https://render.com/docs)
- [Vercel Docs](https://vercel.com/docs)
- [Docker Docs](https://docs.docker.com)
- [FastAPI Deployment](https://fastapi.tiangolo.com/deployment/)

---

Last Updated: 2024
