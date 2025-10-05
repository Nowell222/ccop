from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional
from decimal import Decimal

class TripBase(BaseModel):
    origin: str
    destination: str
    distance_km: float = Field(..., gt=0)
    transport_mode: str
    fuel_type: Optional[str] = "gasoline"
    passengers: int = Field(1, ge=1)

class TripCreate(TripBase):
    trip_date: Optional[datetime] = None
    is_scheduled: bool = False

class TripResponse(TripBase):
    id: int
    user_id: int
    co2_emission_kg: Decimal
    trip_date: datetime
    is_scheduled: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

class EmissionCalculationRequest(BaseModel):
    distance_km: float = Field(..., gt=0)
    transport_mode: str
    fuel_type: Optional[str] = "gasoline"
    passengers: int = Field(1, ge=1)

class EmissionCalculationResponse(BaseModel):
    co2_emission_kg: float
    tree_equivalent: float
    transport_mode: str
    distance_km: float
