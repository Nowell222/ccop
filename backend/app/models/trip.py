from sqlalchemy import Column, Integer, Float, String, DateTime, ForeignKey, DECIMAL, Boolean
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from geoalchemy2 import Geometry
from app.core.database import Base

class Trip(Base):
    __tablename__ = "trips"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    origin = Column(String(255), nullable=False)
    destination = Column(String(255), nullable=False)
    origin_coords = Column(Geometry('POINT', srid=4326))
    destination_coords = Column(Geometry('POINT', srid=4326))
    route = Column(Geometry('LINESTRING', srid=4326))
    distance_km = Column(DECIMAL(10, 2), nullable=False)
    transport_mode = Column(String(50), nullable=False, index=True)
    fuel_type = Column(String(50))
    passengers = Column(Integer, default=1)
    co2_emission_kg = Column(DECIMAL(10, 2), nullable=False)
    trip_date = Column(DateTime(timezone=True), nullable=False, index=True)
    is_scheduled = Column(Boolean, default=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relationships
    user = relationship("User", back_populates="trips")
