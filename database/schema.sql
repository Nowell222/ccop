-- Carbon Emission Tracking Database Schema
-- PostgreSQL 15 + PostGIS 3.3

-- Enable PostGIS extension
CREATE EXTENSION IF NOT EXISTS postgis;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    username VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    age INTEGER CHECK (age >= 13 AND age <= 120),
    sex VARCHAR(20),
    birthday DATE,
    travel_frequency VARCHAR(100),
    travel_reason VARCHAR(100),
    travel_distance VARCHAR(100),
    preferred_transport VARCHAR(100),
    reduce_emissions VARCHAR(100),
    is_active BOOLEAN DEFAULT TRUE,
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_username ON users(username);

-- Trips Table
CREATE TABLE IF NOT EXISTS trips (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    origin VARCHAR(255) NOT NULL,
    destination VARCHAR(255) NOT NULL,
    origin_coords GEOMETRY(Point, 4326),
    destination_coords GEOMETRY(Point, 4326),
    route GEOMETRY(LineString, 4326),
    distance_km DECIMAL(10,2) NOT NULL CHECK (distance_km > 0),
    transport_mode VARCHAR(50) NOT NULL,
    fuel_type VARCHAR(50),
    passengers INTEGER DEFAULT 1 CHECK (passengers >= 1),
    co2_emission_kg DECIMAL(10,2) NOT NULL CHECK (co2_emission_kg >= 0),
    trip_date TIMESTAMP WITH TIME ZONE NOT NULL,
    is_scheduled BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_trips_user_id ON trips(user_id);
CREATE INDEX idx_trips_trip_date ON trips(trip_date);
CREATE INDEX idx_trips_transport_mode ON trips(transport_mode);
CREATE INDEX idx_trips_route ON trips USING GIST(route);
CREATE INDEX idx_trips_origin_coords ON trips USING GIST(origin_coords);

-- Update trigger for users table
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
