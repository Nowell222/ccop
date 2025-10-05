"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Leaf, TrendingDown, AlertCircle } from "lucide-react"
import type { EmissionData } from "@/app/calculator/page"

type Props = {
  data: EmissionData
  onReset: () => void
}

// Emission factors (kg CO2 per unit)
const EMISSION_FACTORS = {
  car: {
    electric: 0.15,
    hybrid: 0.25,
    average: 0.4,
    suv: 0.55,
  },
  publicTransit: 0.14,
  flight: 250, // per round trip
  electricity: 0.92, // per kWh
  naturalGas: 5.3, // per therm
  meatMeal: 3.3,
  waste: 0.5, // per lb
}

function calculateEmissions(data: EmissionData) {
  // Transportation (monthly to yearly)
  const carEmissions =
    data.transportation.carMiles *
    12 *
    EMISSION_FACTORS.car[data.transportation.carType as keyof typeof EMISSION_FACTORS.car]
  const transitEmissions = data.transportation.publicTransitMiles * 12 * EMISSION_FACTORS.publicTransit
  const flightEmissions = data.transportation.flights * EMISSION_FACTORS.flight
  const transportationTotal = carEmissions + transitEmissions + flightEmissions

  // Energy (monthly to yearly)
  const electricityEmissions =
    data.energy.electricity * 12 * EMISSION_FACTORS.electricity * (1 - data.energy.renewablePercent / 100)
  const gasEmissions = data.energy.naturalGas * 12 * EMISSION_FACTORS.naturalGas
  const energyTotal = electricityEmissions + gasEmissions

  // Lifestyle (weekly to yearly)
  const meatEmissions = data.lifestyle.meatMeals * 52 * EMISSION_FACTORS.meatMeal
  const wasteEmissions = data.lifestyle.waste * 52 * EMISSION_FACTORS.waste
  const lifestyleTotal = meatEmissions + wasteEmissions

  const total = transportationTotal + energyTotal + lifestyleTotal

  return {
    transportation: Math.round(transportationTotal),
    energy: Math.round(energyTotal),
    lifestyle: Math.round(lifestyleTotal),
    total: Math.round(total),
  }
}

export function ResultsDisplay({ data, onReset }: Props) {
  const emissions = calculateEmissions(data)
  const averageEmissions = 16000 // Average US carbon footprint in kg CO2/year
  const percentageOfAverage = Math.round((emissions.total / averageEmissions) * 100)

  return (
    <div className="space-y-6">
      {/* Total Emissions Card */}
      <Card className="p-8 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
            <Leaf className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h2 className="font-serif text-4xl font-bold text-foreground mb-2">
              {emissions.total.toLocaleString()} kg
            </h2>
            <p className="text-lg text-muted-foreground">CO₂ per year</p>
          </div>
          <div className="flex items-center justify-center gap-2 text-sm">
            {percentageOfAverage < 100 ? (
              <>
                <TrendingDown className="w-4 h-4 text-primary" />
                <span className="text-primary font-medium">{100 - percentageOfAverage}% below average</span>
              </>
            ) : (
              <>
                <AlertCircle className="w-4 h-4 text-secondary" />
                <span className="text-secondary font-medium">{percentageOfAverage - 100}% above average</span>
              </>
            )}
          </div>
        </div>
      </Card>

      {/* Breakdown */}
      <Card className="p-6">
        <h3 className="font-serif text-2xl font-bold text-foreground mb-6">Emissions Breakdown</h3>
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-foreground">Transportation</span>
              <span className="text-sm text-muted-foreground">{emissions.transportation.toLocaleString()} kg</span>
            </div>
            <Progress value={(emissions.transportation / emissions.total) * 100} className="h-3" />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-foreground">Energy</span>
              <span className="text-sm text-muted-foreground">{emissions.energy.toLocaleString()} kg</span>
            </div>
            <Progress value={(emissions.energy / emissions.total) * 100} className="h-3" />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-foreground">Lifestyle</span>
              <span className="text-sm text-muted-foreground">{emissions.lifestyle.toLocaleString()} kg</span>
            </div>
            <Progress value={(emissions.lifestyle / emissions.total) * 100} className="h-3" />
          </div>
        </div>
      </Card>

      {/* Recommendations */}
      <Card className="p-6">
        <h3 className="font-serif text-2xl font-bold text-foreground mb-4">Ways to Reduce</h3>
        <ul className="space-y-3 text-foreground">
          {emissions.transportation > emissions.energy && emissions.transportation > emissions.lifestyle && (
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span className="text-pretty">
                Consider carpooling, public transit, or an electric vehicle to reduce transportation emissions
              </span>
            </li>
          )}
          {emissions.energy > emissions.transportation && emissions.energy > emissions.lifestyle && (
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span className="text-pretty">
                Switch to renewable energy sources or improve home insulation to lower energy consumption
              </span>
            </li>
          )}
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">•</span>
            <span className="text-pretty">Reduce meat consumption and choose local, seasonal produce</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">•</span>
            <span className="text-pretty">Minimize waste through recycling, composting, and conscious consumption</span>
          </li>
        </ul>
      </Card>

      <Button onClick={onReset} variant="outline" className="w-full bg-transparent">
        Calculate Again
      </Button>
    </div>
  )
}
