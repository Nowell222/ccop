-- Enable PostGIS extension
CREATE EXTENSION IF NOT EXISTS postgis;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    username VARCHAR(100) UNIQUE NOT NULL,
    hashed_password VARCHAR(255) NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    age INTEGER,
    sex VARCHAR(20),
    birthday DATE,
    travel_frequency VARCHAR(50),
    travel_reason VARCHAR(100),
    travel_distance VARCHAR(50),
    preferred_transport VARCHAR(50),
    reduce_emissions BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create trips table
CREATE TABLE IF NOT EXISTS trips (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    location VARCHAR(255) NOT NULL,
    trip_date DATE NOT NULL,
    distance FLOAT NOT NULL,
    transport_mode VARCHAR(50) NOT NULL,
    co2_emission FLOAT NOT NULL,
    is_scheduled BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes
CREATE INDEX idx_trips_user_id ON trips(user_id);
CREATE INDEX idx_trips_date ON trips(trip_date);
CREATE INDEX idx_trips_scheduled ON trips(is_scheduled);

-- Insert sample data
INSERT INTO users (email, username, hashed_password, first_name, last_name, age, sex, birthday, travel_frequency, travel_reason, travel_distance, preferred_transport, reduce_emissions)
VALUES 
    ('demo@carbon.com', 'demo_user', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyYqJqJqJqJq', 'Demo', 'User', 25, 'Male', '1999-01-01', 'Weekly', 'Work', '10-50km', 'Bicycle', true);
