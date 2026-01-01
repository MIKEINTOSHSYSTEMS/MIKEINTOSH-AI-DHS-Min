@echo off
echo ========================================
echo MERQ DHS - Windows Setup
echo ========================================

REM Check prerequisites
where node >nul 2>nul
if errorlevel 1 (
  echo ❌ Node.js not found. Install Node.js 18+ from https://nodejs.org/
  pause
  exit /b 1
)

where docker >nul 2>nul
if errorlevel 1 (
  echo ❌ Docker not found. Install Docker Desktop from https://docker.com/
  pause
  exit /b 1
)

echo ✅ All prerequisites found
echo.

echo 📦 Installing dependencies...
call npm run install:all
if errorlevel 1 (
  echo ❌ Failed to install dependencies
  pause
  exit /b 1
)

echo 🐳 Building Docker containers...
docker-compose build
if errorlevel 1 (
  echo ❌ Failed to build Docker images
  pause
  exit /b 1
)

echo 🚀 Starting services...
docker-compose up -d
if errorlevel 1 (
  echo ❌ Failed to start services
  pause
  exit /b 1
)

echo ⏳ Waiting for services to be ready...
timeout /t 30 /nobreak >nul

echo.
echo ========================================
echo ✅ SETUP COMPLETE!
echo ========================================
echo.
echo Services running:
echo • Backend API: http://localhost:3000
echo • Web Dashboard: http://localhost:3001
echo • PostgreSQL: localhost:5432
echo • Redis: localhost:6379
echo.
echo Next steps:
echo 1. Run database migrations: npm run db:migrate
echo 2. Seed database: npm run db:seed
echo 3. Start mobile app: cd mobile && npm start
echo.
pause