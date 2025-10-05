from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func, extract
from app.core.database import get_db
from app.core.security import get_current_user
from app.models.trip import Trip
from app.models.user import User
from datetime import datetime, timedelta

router = APIRouter()

@router.get("/summary")
async def get_emission_summary(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get overall emission summary for current user"""
    total_emissions = db.query(func.sum(Trip.co2_emission_kg)).filter(
        Trip.user_id == current_user.id,
        Trip.is_scheduled == False
    ).scalar() or 0
    
    total_trips = db.query(func.count(Trip.id)).filter(
        Trip.user_id == current_user.id,
        Trip.is_scheduled == False
    ).scalar() or 0
    
    avg_emission = db.query(func.avg(Trip.co2_emission_kg)).filter(
        Trip.user_id == current_user.id,
        Trip.is_scheduled == False
    ).scalar() or 0
    
    # Current month emissions
    current_month = datetime.now().month
    current_year = datetime.now().year
    
    month_emissions = db.query(func.sum(Trip.co2_emission_kg)).filter(
        Trip.user_id == current_user.id,
        Trip.is_scheduled == False,
        extract('month', Trip.trip_date) == current_month,
        extract('year', Trip.trip_date) == current_year
    ).scalar() or 0
    
    return {
        "total_co2_kg": float(total_emissions),
        "total_trips": total_trips,
        "average_co2_per_trip": float(avg_emission),
        "tree_equivalent": float(total_emissions / 21.77),
        "current_month_co2_kg": float(month_emissions)
    }

@router.get("/monthly")
async def get_monthly_emissions(
    year: int = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get monthly emission breakdown"""
    if not year:
        year = datetime.now().year
    
    monthly_data = db.query(
        extract('month', Trip.trip_date).label('month'),
        func.sum(Trip.co2_emission_kg).label('total_co2'),
        func.count(Trip.id).label('trip_count')
    ).filter(
        Trip.user_id == current_user.id,
        Trip.is_scheduled == False,
        extract('year', Trip.trip_date) == year
    ).group_by('month').all()
    
    return [
        {
            "month": int(row.month),
            "total_co2_kg": float(row.total_co2),
            "trip_count": row.trip_count
        }
        for row in monthly_data
    ]

@router.get("/by-transport")
async def get_emissions_by_transport(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get emission breakdown by transport mode"""
    transport_data = db.query(
        Trip.transport_mode,
        func.sum(Trip.co2_emission_kg).label('total_co2'),
        func.count(Trip.id).label('trip_count')
    ).filter(
        Trip.user_id == current_user.id,
        Trip.is_scheduled == False
    ).group_by(Trip.transport_mode).all()
    
    return [
        {
            "transport_mode": row.transport_mode,
            "total_co2_kg": float(row.total_co2),
            "trip_count": row.trip_count
        }
        for row in transport_data
    ]
