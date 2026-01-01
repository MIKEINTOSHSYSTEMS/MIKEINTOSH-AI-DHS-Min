
# MERQ DHS - COMPLETE PROJECT
Generated: 2026-01-01T20:59:07.246Z

## PROJECT STRUCTURE
├── backend/              # NestJS API server
├── mobile/              # React Native mobile app
├── web-dashboard/       # React web dashboard
├── ml-engine/          # Python ML engine
├── infrastructure/      # Docker, Kubernetes configs
├── documentation/       # Project documentation
└── scripts/            # Setup and utility scripts

## GETTING STARTED

### Option 1: Quick Start with Docker
1. Run: ./setup.sh
2. Access: http://localhost:3001

### Option 2: Manual Setup
1. Install dependencies: npm run install:all
2. Start database: docker-compose up postgres redis -d
3. Run backend: cd backend && npm run dev
4. Run web: cd web-dashboard && npm start
5. Run mobile: cd mobile && npm start

### Default Credentials
- HEW Login: +251911111111 / password123
- Supervisor: Yes

## API ENDPOINTS
- GET /api - Swagger documentation
- POST /api/auth/login - User login
- GET /api/patients - List patients
- GET /api/households - List households

## NEXT STEPS
1. Configure .env files for production
2. Set up SSL certificates
3. Configure SMS/Email services
4. Set up monitoring (Grafana/Prometheus)

## SUPPORT
For issues and questions, check documentation/ folder
