#!/bin/bash

echo "🌱 Carbon Copy - Vehicle Carbon Emission Tracking App Setup"
echo "============================================================"

# Create project structure
mkdir -p carbon-copy-app
cd carbon-copy-app

# Create backend structure
mkdir -p backend/app/{core,models,schemas,routers,services,scripts}
mkdir -p backend/app/core
mkdir -p backend/app/models
mkdir -p backend/app/schemas
mkdir -p backend/app/routers
mkdir -p backend/app/services

# Create frontend structure
mkdir -p frontend/src/{components,pages,store,lib,assets}

echo "✅ Project structure created"

# Copy Docker files
echo "📦 Setting up Docker configuration..."

# Backend Dockerfile
cat > backend/Dockerfile << 'EOF'
FROM python:3.11-slim
WORKDIR /app
RUN apt-get update && apt-get install -y gcc postgresql-client && rm -rf /var/lib/apt/lists/*
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 8000
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
EOF

# Frontend Dockerfile
cat > frontend/Dockerfile << 'EOF'
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "3000"]
EOF

echo "✅ Docker configuration complete"

# Create docker-compose.yml
cat > docker-compose.yml << 'EOF'
version: '3.8'
services:
  db:
    image: postgis/postgis:15-3.3
    container_name: carbon_db
    environment:
      POSTGRES_USER: carbon_user
      POSTGRES_PASSWORD: carbon_pass
      POSTGRES_DB: carbon_emissions_db
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./backend/scripts/init_db.sql:/docker-entrypoint-initdb.d/init_db.sql
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U carbon_user -d carbon_emissions_db"]
      interval: 10s
      timeout: 5s
      retries: 5
  redis:
    image: redis:7-alpine
    container_name: carbon_redis
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
  backend:
    build: ./backend
    container_name: carbon_backend
    environment:
      DATABASE_URL: postgresql://carbon_user:carbon_pass@db:5432/carbon_emissions_db
      REDIS_URL: redis://redis:6379
      SECRET_KEY: your-secret-key-change-in-production
    ports:
      - "8000:8000"
    depends_on:
      db:
        condition: service_healthy
    volumes:
      - ./backend:/app
  frontend:
    build: ./frontend
    container_name: carbon_frontend
    environment:
      VITE_API_URL: http://localhost:8000
    ports:
      - "3000:3000"
    depends_on:
      - backend
    volumes:
      - ./frontend:/app
      - /app/node_modules
volumes:
  postgres_data:
  redis_data:
EOF

echo "✅ Docker Compose configuration complete"

# Create README
cat > README.md << 'EOF'
# Carbon Copy - Vehicle Carbon Emission Tracking App

## Quick Start

1. Make the script executable:
```bash
chmod +x carbon_init_script.sh
