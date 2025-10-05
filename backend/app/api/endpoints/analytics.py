from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func, extract
from app.core.database import get_db
from app.core.security import get_current_user
from app.models.trip import Trip
from app.models.user import User
from datetime import datetime, timedelta

router = APIRouter()

@router.get("/dashboard")
async def get_dashboard_data(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get complete dashboard analytics"""
    # Last 30 days
    thirty_days_ago = datetime.now() - timedelta(days=30)
    
    recent_emissions = db.query(func.sum(Trip.co2_emission_kg)).filter(
        Trip.user_id == current_user.id,
        Trip.is_scheduled == False,
        Trip.trip_date >= thirty_days_ago
    ).scalar() or 0
    
    recent_trips = db.query(func.count(Trip.id)).filter(
        Trip.user_id == current_user.id,
        Trip.is_scheduled == False,
        Trip.trip_date >= thirty_days_ago
    ).scalar() or 0
    
    # All time stats
    total_emissions = db.query(func.sum(Trip.co2_emission_kg)).filter(
        Trip.user_id == current_user.id,
        Trip.is_scheduled == False
    ).scalar() or 0
    
    total_trips = db.query(func.count(Trip.id)).filter(
        Trip.user_id == current_user.id,
        Trip.is_scheduled == False
    ).scalar() or 0
    
    # Recent trips
    recent_trip_list = db.query(Trip).filter(
        Trip.user_id == current_user.id,
        Trip.is_scheduled == False
    ).order_by(Trip.trip_date.desc()).limit(5).all()
    
    return {
        "last_30_days": {
            "total_co2_kg": float(recent_emissions),
            "trip_count": recent_trips
        },
        "all_time": {
            "total_co2_kg": float(total_emissions),
            "trip_count": total_trips,
            "tree_equivalent": float(total_emissions / 21.77)
        },
        "recent_trips": [
            {
                "id": trip.id,
                "origin": trip.origin,
                "destination": trip.destination,
                "co2_emission_kg": float(trip.co2_emission_kg),
                "trip_date": trip.trip_date.isoformat(),
                "transport_mode": trip.transport_mode
            }
            for trip in recent_trip_list
        ]
    }
