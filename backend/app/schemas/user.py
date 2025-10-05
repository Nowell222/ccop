from pydantic import BaseModel, EmailStr, Field
from datetime import date, datetime
from typing import Optional

class UserBase(BaseModel):
    email: EmailStr
    username: str = Field(..., min_length=3, max_length=50)
    first_name: Optional[str] = None
    last_name: Optional[str] = None

class UserCreate(UserBase):
    password: str = Field(..., min_length=8)
    age: Optional[int] = Field(None, ge=13, le=120)
    sex: Optional[str] = None
    birthday: Optional[date] = None

class UserUpdate(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    age: Optional[int] = Field(None, ge=13, le=120)
    sex: Optional[str] = None
    birthday: Optional[date] = None
    travel_frequency: Optional[str] = None
    travel_reason: Optional[str] = None
    travel_distance: Optional[str] = None
    preferred_transport: Optional[str] = None
    reduce_emissions: Optional[str] = None

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(UserBase):
    id: int
    is_active: bool
    created_at: datetime
    travel_frequency: Optional[str] = None
    travel_reason: Optional[str] = None
    travel_distance: Optional[str] = None
    preferred_transport: Optional[str] = None
    reduce_emissions: Optional[str] = None
    
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse
