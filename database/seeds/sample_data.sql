-- Sample data for testing

-- Insert sample user (password: testpass123)
INSERT INTO users (email, username, password_hash, first_name, last_name, age)
VALUES 
    ('test@example.com', 'testuser', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyYqNRqNRqNR', 'Test', 'User', 25),
    ('demo@example.com', 'demouser', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyYqNRqNRqNR', 'Demo', 'User', 30)
ON CONFLICT (email) DO NOTHING;

-- Insert sample trips
INSERT INTO trips (user_id, origin, destination, distance_km, transport_mode, fuel_type, passengers, co2_emission_kg, trip_date, is_scheduled)
VALUES 
    (1, 'Muzon, San Juan', 'Laiya, San Juan, Batangas', 50.0, 'Jeepney', 'diesel', 1, 7.50, CURRENT_TIMESTAMP - INTERVAL '5 days', false),
    (1, 'Home', 'Office', 10.2, 'Car', 'gasoline', 1, 1.96, CURRENT_TIMESTAMP - INTERVAL '3 days', false),
    (1, 'Mall', 'Home', 5.5, 'Motorcycle', 'gasoline', 1, 0.57, CURRENT_TIMESTAMP - INTERVAL '1 day', false)
ON CONFLICT DO NOTHING;
