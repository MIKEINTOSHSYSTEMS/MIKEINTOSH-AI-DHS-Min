#!/bin/bash

echo "========================================"
echo "MERQ DHS - Complete Setup"
echo "========================================"

# Check prerequisites
command -v node >/dev/null 2>&1 || { echo "❌ Node.js not found. Install Node.js 18+"; exit 1; }
command -v docker >/dev/null 2>&1 || { echo "❌ Docker not found. Install Docker"; exit 1; }
command -v docker-compose >/dev/null 2>&1 || { echo "❌ Docker Compose not found"; exit 1; }

echo "✅ All prerequisites found"

# Install dependencies
echo "📦 Installing dependencies..."
npm run install:all

# Build and start services
echo "🐳 Building Docker containers..."
docker-compose build

echo "🚀 Starting services..."
docker-compose up -d

echo "⏳ Waiting for services to be ready..."
sleep 30

echo "🎉 Setup complete!"
echo ""
echo "Services running:"
echo "• Backend API: http://localhost:3000"
echo "• Web Dashboard: http://localhost:3001"
echo "• API Documentation: http://localhost:3000/api"
echo ""
echo "To start mobile app:"
echo "  cd mobile && npm start"
echo ""
echo "Default login:"
echo "  Phone: +251911111111"
echo "  Password: password123"