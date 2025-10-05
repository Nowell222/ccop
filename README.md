# Carbon Copy - Vehicle Carbon Emission Tracking

Track. Reduce. Travel Green.

A comprehensive web application for tracking and reducing your travel carbon emissions.

## Features

- Multi-modal trip logging (car, motorcycle, bus, train, bicycle, walking, etc.)
- Real-time CO2 emission calculations
- Interactive dashboard with analytics
- Monthly emission trends and comparisons
- S.A.G.E. AI assistant for personalized recommendations
- Scheduled travel planning
- Smartwatch integration support
- Progressive Web App (PWA) with offline functionality

## Tech Stack

### Backend
- FastAPI (Python 3.11+)
- PostgreSQL 15 + PostGIS 3.3
- Redis 7
- SQLAlchemy ORM
- JWT Authentication

### Frontend
- React 18 + Vite
- TailwindCSS
- Zustand (State Management)
- Recharts (Data Visualization)
- Axios (API Client)

## Quick Start

### Prerequisites
- Docker & Docker Compose
- Node.js 18+ (for local development)
- Python 3.11+ (for local development)

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd carbon-copy-app
\`\`\`

2. Start with Docker (Recommended):
\`\`\`bash
docker-compose up -d
\`\`\`

3. Access the application:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/api/docs

### Manual Setup

**Backend:**
\`\`\`bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
\`\`\`

**Frontend:**
\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Trips
- `POST /api/trips/` - Create new trip
- `GET /api/trips/` - Get user trips
- `GET /api/trips/{id}` - Get trip details
- `DELETE /api/trips/{id}` - Delete trip
- `POST /api/trips/calculate-emission` - Calculate emission

### Emissions
- `GET /api/emissions/summary` - Get emission summary
- `GET /api/emissions/monthly` - Get monthly breakdown
- `GET /api/emissions/by-transport` - Get by transport mode

### Analytics
- `GET /api/analytics/dashboard` - Get dashboard data

### Users
- `GET /api/users/me` - Get current user profile
- `PUT /api/users/me` - Update user profile

## Environment Variables

### Backend (.env)
\`\`\`
DATABASE_URL=postgresql://postgres:password@localhost:5432/carbon_app
SECRET_KEY=your-secret-key
REDIS_URL=redis://localhost:6379/0
\`\`\`

### Frontend (.env)
\`\`\`
VITE_API_BASE_URL=http://localhost:8000
\`\`\`

## License

MIT License

## Support

For issues and questions, please open an issue on GitHub.
