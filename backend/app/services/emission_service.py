class EmissionService:
    """Service for calculating CO2 emissions based on transport mode"""
    
    # Emission factors in kg CO2 per km
    EMISSION_FACTORS = {
        "car": 0.192,
        "motorcycle": 0.103,
        "bus": 0.089,
        "train": 0.041,
        "bicycle": 0.0,
        "walking": 0.0,
        "tricycle": 0.120,
        "jeepney": 0.150,
        "van": 0.180,
        "suv": 0.250,
        "electric_car": 0.053,
        "hybrid_car": 0.120,
    }
    
    def calculate_emission(
        self,
        distance_km: float,
        transport_mode: str,
        fuel_type: str = "gasoline",
        passengers: int = 1
    ) -> float:
        """Calculate CO2 emission for a trip"""
        mode_lower = transport_mode.lower().replace(" ", "_")
        
        # Get base emission factor
        emission_factor = self.EMISSION_FACTORS.get(mode_lower, 0.192)
        
        # Calculate total emission
        total_emission = distance_km * emission_factor
        
        # Adjust for passengers (carpooling reduces per-person emission)
        if passengers > 1 and mode_lower in ["car", "van", "suv"]:
            total_emission = total_emission / passengers
        
        return round(total_emission, 2)
    
    def calculate_tree_equivalent(self, co2_kg: float) -> float:
        """Calculate tree equivalent (trees needed to absorb CO2 per year)"""
        # Average tree absorbs ~21.77 kg CO2 per year
        return round(co2_kg / 21.77, 2)
    
    def get_recommendations(self, current_mode: str, distance_km: float) -> list:
        """Get emission reduction recommendations"""
        recommendations = []
        
        current_emission = self.calculate_emission(distance_km, current_mode)
        
        # Compare with other modes
        alternatives = {
            "walking": "Walk",
            "bicycle": "Bike",
            "bus": "Take the bus",
            "train": "Take the train",
            "electric_car": "Use an electric vehicle"
        }
        
        for mode, description in alternatives.items():
            alt_emission = self.calculate_emission(distance_km, mode)
            if alt_emission < current_emission:
                savings = current_emission - alt_emission
                recommendations.append({
                    "mode": mode,
                    "description": description,
                    "savings_kg": round(savings, 2),
                    "percentage": round((savings / current_emission) * 100, 1)
                })
        
        return sorted(recommendations, key=lambda x: x['savings_kg'], reverse=True)
