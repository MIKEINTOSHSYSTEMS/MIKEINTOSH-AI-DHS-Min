#!/bin/bash

echo "Initializing database..."

# Run migrations
cd backend
npm run db:migrate

# Seed database
npm run db:seed

echo "Database initialized successfully!"