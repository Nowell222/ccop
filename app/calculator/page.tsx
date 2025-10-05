"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { TransportationForm } from "@/components/calculator/transportation-form"
import { EnergyForm } from "@/components/calculator/energy-form"
import { LifestyleForm } from "@/components/calculator/lifestyle-form"
import { ResultsDisplay } from "@/components/calculator/results-display"
import { Leaf, ArrowLeft } from "lucide-react"
import Link from "next/link"

export type EmissionData = {
  transportation: {
    carMiles: number
    carType: string
    publicTransitMiles: number
    flights: number
  }
  energy: {
    electricity: number
    naturalGas: number
    renewablePercent: number
  }
  lifestyle: {
    meatMeals: number
    localFood: number
    waste: number
  }
}

export default function CalculatorPage() {
  const [step, setStep] = useState(1)
  const [emissionData, setEmissionData] = useState<EmissionData>({
    transportation: {
      carMiles: 0,
      carType: "average",
      publicTransitMiles: 0,
      flights: 0,
    },
    energy: {
      electricity: 0,
      naturalGas: 0,
      renewablePercent: 0,
    },
    lifestyle: {
      meatMeals: 0,
      localFood: 50,
      waste: 0,
    },
  })

  const updateTransportation = (data: EmissionData["transportation"]) => {
    setEmissionData((prev) => ({ ...prev, transportation: data }))
  }

  const updateEnergy = (data: EmissionData["energy"]) => {
    setEmissionData((prev) => ({ ...prev, energy: data }))
  }

  const updateLifestyle = (data: EmissionData["lifestyle"]) => {
    setEmissionData((prev) => ({ ...prev, lifestyle: data }))
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back</span>
          </Link>
          <div className="flex items-center gap-2">
            <Leaf className="w-6 h-6 text-primary" />
            <h1 className="font-serif text-2xl font-bold text-foreground">Carbon Calculator</h1>
          </div>
          <div className="w-20" />
        </div>
      </header>

      {/* Progress Indicator */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-center gap-2 mb-8">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                  s === step
                    ? "bg-primary text-primary-foreground"
                    : s < step
                      ? "bg-primary/20 text-primary"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                {s}
              </div>
              {s < 4 && <div className={`w-12 h-1 ${s < step ? "bg-primary" : "bg-muted"}`} />}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="max-w-2xl mx-auto">
          {step === 1 && (
            <Card className="p-6 md:p-8">
              <h2 className="font-serif text-3xl font-bold text-foreground mb-2 text-balance">Transportation</h2>
              <p className="text-muted-foreground mb-6 text-pretty">
                Tell us about your travel habits to calculate your transportation emissions.
              </p>
              <TransportationForm
                data={emissionData.transportation}
                onUpdate={updateTransportation}
                onNext={() => setStep(2)}
              />
            </Card>
          )}

          {step === 2 && (
            <Card className="p-6 md:p-8">
              <h2 className="font-serif text-3xl font-bold text-foreground mb-2 text-balance">Energy Usage</h2>
              <p className="text-muted-foreground mb-6 text-pretty">
                Share your home energy consumption to understand your carbon footprint.
              </p>
              <EnergyForm
                data={emissionData.energy}
                onUpdate={updateEnergy}
                onNext={() => setStep(3)}
                onBack={() => setStep(1)}
              />
            </Card>
          )}

          {step === 3 && (
            <Card className="p-6 md:p-8">
              <h2 className="font-serif text-3xl font-bold text-foreground mb-2 text-balance">Lifestyle Choices</h2>
              <p className="text-muted-foreground mb-6 text-pretty">
                Your daily choices make a difference. Let's calculate their impact.
              </p>
              <LifestyleForm
                data={emissionData.lifestyle}
                onUpdate={updateLifestyle}
                onNext={() => setStep(4)}
                onBack={() => setStep(2)}
              />
            </Card>
          )}

          {step === 4 && <ResultsDisplay data={emissionData} onReset={() => setStep(1)} />}
        </div>
      </div>
    </div>
  )
}
