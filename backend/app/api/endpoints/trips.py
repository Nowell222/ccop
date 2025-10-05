from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime
from app.core.database import get_db
from app.core.security import get_current_user
from app.schemas.trip import TripCreate, TripResponse, EmissionCalculationRequest, EmissionCalculationResponse
from app.models.trip import Trip
from app.models.user import User
from app.services.emission_service import EmissionService

router = APIRouter()
emission_service = EmissionService()

@router.post("/", response_model=TripResponse, status_code=status.HTTP_201_CREATED)
async def create_trip(
    trip_data: TripCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Create a new trip and calculate emissions"""
    # Calculate emission
    co2_emission = emission_service.calculate_emission(
        trip_data.distance_km,
        trip_data.transport_mode,
        trip_data.fuel_type,
        trip_data.passengers
    )
    
    # Create trip
    new_trip = Trip(
        user_id=current_user.id,
        origin=trip_data.origin,
        destination=trip_data.destination,
        distance_km=trip_data.distance_km,
        transport_mode=trip_data.transport_mode,
        fuel_type=trip_data.fuel_type,
        passengers=trip_data.passengers,
        co2_emission_kg=co2_emission,
        trip_date=trip_data.trip_date or datetime.utcnow(),
        is_scheduled=trip_data.is_scheduled
    )
    
    db.add(new_trip)
    db.commit()
    db.refresh(new_trip)
    
    return new_trip

@router.get("/", response_model=List[TripResponse])
async def get_user_trips(
    skip: int = 0,
    limit: int = 100,
    scheduled: bool = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get all trips for current user"""
    query = db.query(Trip).filter(Trip.user_id == current_user.id)
    
    if scheduled is not None:
        query = query.filter(Trip.is_scheduled == scheduled)
    
    trips = query.order_by(Trip.trip_date.desc()).offset(skip).limit(limit).all()
    return trips

@router.get("/{trip_id}", response_model=TripResponse)
async def get_trip(
    trip_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get a specific trip by ID"""
    trip = db.query(Trip).filter(
        Trip.id == trip_id,
        Trip.user_id == current_user.id
    ).first()
    
    if not trip:
        raise HTTPException(status_code=404, detail="Trip not found")
    return trip

@router.delete("/{trip_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_trip(
    trip_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Delete a trip"""
    trip = db.query(Trip).filter(
        Trip.id == trip_id,
        Trip.user_id == current_user.id
    ).first()
    
    if not trip:
        raise HTTPException(status_code=404, detail="Trip not found")
    
    db.delete(trip)
    db.commit()
    return None

@router.post("/calculate-emission", response_model=EmissionCalculationResponse)
async def calculate_emission(request: EmissionCalculationRequest):
    """Calculate emission without saving"""
    co2_emission = emission_service.calculate_emission(
        request.distance_km,
        request.transport_mode,
        request.fuel_type,
        request.passengers
    )
    tree_equivalent = emission_service.calculate_tree_equivalent(co2_emission)
    
    return {
        "co2_emission_kg": co2_emission,
        "tree_equivalent": tree_equivalent,
        "transport_mode": request.transport_mode,
        "distance_km": request.distance_km
    }
