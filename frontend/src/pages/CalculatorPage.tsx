"use client"

import type React from "react"
import { useState } from "react"
import { Calculator, MapPin, TrendingDown, Leaf, ArrowRight } from "lucide-react"
import { api } from "../lib/api"

interface CalculationResult {
  distance_km: number
  transport_mode: string
  co2_emission_kg: number
  tree_equivalent: number
  comparison: {
    car: number
    bus: number
    train: number
    bicycle: number
  }
}

export default function CalculatorPage() {
  const [formData, setFormData] = useState({
    origin: "",
    destination: "",
    distance_km: "",
    transport_mode: "",
  })
  const [result, setResult] = useState<CalculationResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)
    setResult(null)

    try {
      const response = await api.post("/emissions/calculate", {
        distance_km: Number.parseFloat(formData.distance_km),
        transport_mode: formData.transport_mode,
      })
      setResult(response.data)
    } catch (err: any) {
      setError(err.response?.data?.detail || "Failed to calculate emissions")
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setFormData({
      origin: "",
      destination: "",
      distance_km: "",
      transport_mode: "",
    })
    setResult(null)
    setError("")
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h2 className="text-4xl font-serif font-bold text-olive mb-2">Carbon Calculator</h2>
        <p className="text-olive-dark">Calculate the carbon footprint of your journey</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Calculator Form */}
        <div className="bg-white rounded-2xl border border-olive/10 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-olive/10 flex items-center justify-center">
              <Calculator className="w-6 h-6 text-olive" />
            </div>
            <h3 className="text-xl font-serif font-bold text-olive">Trip Details</h3>
          </div>

          <form onSubmit={handleCalculate} className="space-y-6">
            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-800 text-sm">{error}</div>
            )}

            <div>
              <label htmlFor="calc-origin" className="block text-sm font-medium text-olive mb-2">
                <MapPin className="w-4 h-4 inline mr-1" />
                Origin (Optional)
              </label>
              <input
                id="calc-origin"
                type="text"
                value={formData.origin}
                onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
                className="w-full px-4 py-3 border border-olive/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-olive/20 focus:border-olive transition-colors"
                placeholder="e.g., Manila"
              />
            </div>

            <div>
              <label htmlFor="calc-destination" className="block text-sm font-medium text-olive mb-2">
                <MapPin className="w-4 h-4 inline mr-1" />
                Destination (Optional)
              </label>
              <input
                id="calc-destination"
                type="text"
                value={formData.destination}
                onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                className="w-full px-4 py-3 border border-olive/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-olive/20 focus:border-olive transition-colors"
                placeholder="e.g., Quezon City"
              />
            </div>

            <div>
              <label htmlFor="calc-distance" className="block text-sm font-medium text-olive mb-2">
                Distance (km) *
              </label>
              <input
                id="calc-distance"
                type="number"
                step="0.1"
                min="0.1"
                required
                value={formData.distance_km}
                onChange={(e) => setFormData({ ...formData, distance_km: e.target.value })}
                className="w-full px-4 py-3 border border-olive/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-olive/20 focus:border-olive transition-colors"
                placeholder="e.g., 15.5"
              />
            </div>

            <div>
              <label htmlFor="calc-transport" className="block text-sm font-medium text-olive mb-2">
                Transport Mode *
              </label>
              <select
                id="calc-transport"
                required
                value={formData.transport_mode}
                onChange={(e) => setFormData({ ...formData, transport_mode: e.target.value })}
                className="w-full px-4 py-3 border border-olive/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-olive/20 focus:border-olive transition-colors"
              >
                <option value="">Select transport mode</option>
                <option value="car">Car</option>
                <option value="motorcycle">Motorcycle</option>
                <option value="bus">Bus</option>
                <option value="train">Train</option>
                <option value="bicycle">Bicycle</option>
                <option value="walking">Walking</option>
                <option value="jeepney">Jeepney</option>
                <option value="tricycle">Tricycle</option>
                <option value="plane">Plane</option>
              </select>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="flex-1 px-6 py-3 border border-olive/20 text-olive rounded-lg hover:bg-olive/5 transition-colors font-medium"
              >
                Reset
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-6 py-3 bg-terracotta text-cream rounded-lg hover:bg-terracotta-dark transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
              >
                <Calculator className="w-5 h-5" />
                {loading ? "Calculating..." : "Calculate"}
              </button>
            </div>
          </form>
        </div>

        {/* Results */}
        <div className="bg-white rounded-2xl border border-olive/10 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-terracotta/10 flex items-center justify-center">
              <TrendingDown className="w-6 h-6 text-terracotta" />
            </div>
            <h3 className="text-xl font-serif font-bold text-olive">Results</h3>
          </div>

          {result ? (
            <div className="space-y-6">
              {/* Main Result */}
              <div className="p-6 bg-terracotta/5 rounded-xl border border-terracotta/20">
                <p className="text-sm text-olive-dark mb-2">Your trip will emit</p>
                <p className="text-4xl font-bold text-terracotta mb-1">{result.co2_emission_kg.toFixed(2)} kg</p>
                <p className="text-sm text-olive-dark">of CO₂</p>
              </div>

              {/* Tree Equivalent */}
              <div className="flex items-center gap-4 p-4 bg-sage/20 rounded-lg">
                <Leaf className="w-8 h-8 text-olive flex-shrink-0" />
                <div>
                  <p className="text-sm text-olive-dark">Tree Equivalent</p>
                  <p className="text-lg font-bold text-olive">
                    {result.tree_equivalent.toFixed(2)} trees needed per year
                  </p>
                </div>
              </div>

              {/* Comparison */}
              <div>
                <h4 className="font-bold text-olive mb-3">Compare with other modes:</h4>
                <div className="space-y-3">
                  {Object.entries(result.comparison).map(([mode, emission]) => (
                    <div key={mode} className="flex items-center justify-between p-3 bg-cream/50 rounded-lg">
                      <span className="capitalize text-olive">{mode}</span>
                      <span className="font-medium text-olive">{emission.toFixed(2)} kg CO₂</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tips */}
              <div className="p-4 bg-olive/5 rounded-lg border border-olive/10">
                <p className="text-sm font-medium text-olive mb-2">💡 Tip:</p>
                <p className="text-sm text-olive-dark leading-relaxed">
                  {result.co2_emission_kg > 5
                    ? "Consider carpooling or using public transport to reduce your carbon footprint significantly."
                    : "Great choice! You're already making an eco-friendly decision."}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-16 h-16 rounded-full bg-olive/10 flex items-center justify-center mb-4">
                <ArrowRight className="w-8 h-8 text-olive/40" />
              </div>
              <p className="text-olive-dark mb-2">Enter trip details</p>
              <p className="text-sm text-olive-dark/60">Fill in the form to calculate emissions</p>
            </div>
          )}
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        <div className="bg-white rounded-2xl border border-olive/10 p-6">
          <h4 className="font-bold text-olive mb-2">How it works</h4>
          <p className="text-sm text-olive-dark leading-relaxed">
            We calculate CO₂ emissions based on average emission factors for each transport mode and the distance
            traveled.
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-olive/10 p-6">
          <h4 className="font-bold text-olive mb-2">Why it matters</h4>
          <p className="text-sm text-olive-dark leading-relaxed">
            Understanding your carbon footprint helps you make informed decisions about your travel choices.
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-olive/10 p-6">
          <h4 className="font-bold text-olive mb-2">Take action</h4>
          <p className="text-sm text-olive-dark leading-relaxed">
            Small changes in your daily commute can make a big difference for the environment over time.
          </p>
        </div>
      </div>
    </div>
  )
}
