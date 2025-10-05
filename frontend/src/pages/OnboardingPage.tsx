"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Leaf, ArrowRight, ArrowLeft } from "lucide-react"
import { useAuthStore } from "../store/authStore"
import { api } from "../lib/api"

const STEPS = [
  {
    title: "Tell us about yourself",
    fields: ["age", "sex", "birthday"],
  },
  {
    title: "Your travel habits",
    fields: ["travel_frequency", "travel_reason", "travel_distance"],
  },
  {
    title: "Sustainability goals",
    fields: ["preferred_transport", "reduce_emissions"],
  },
]

export default function OnboardingPage() {
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({
    age: "",
    sex: "",
    birthday: "",
    travel_frequency: "",
    travel_reason: "",
    travel_distance: "",
    preferred_transport: "",
    reduce_emissions: "",
  })

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    try {
      await api.put("/users/me", {
        age: formData.age ? Number.parseInt(formData.age) : null,
        sex: formData.sex || null,
        birthday: formData.birthday || null,
        travel_frequency: formData.travel_frequency || null,
        travel_reason: formData.travel_reason || null,
        travel_distance: formData.travel_distance || null,
        preferred_transport: formData.preferred_transport || null,
        reduce_emissions: formData.reduce_emissions || null,
      })
      navigate("/app/dashboard")
    } catch (error) {
      console.error("Failed to update profile:", error)
    }
  }

  const progress = ((currentStep + 1) / STEPS.length) * 100

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-12 h-12 rounded-full bg-olive flex items-center justify-center">
            <Leaf className="w-7 h-7 text-cream" />
          </div>
          <span className="text-3xl font-serif font-bold text-olive">Carbon Copy</span>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-olive-dark mb-2">
            <span>
              Step {currentStep + 1} of {STEPS.length}
            </span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <div className="h-2 bg-olive/10 rounded-full overflow-hidden">
            <div className="h-full bg-olive transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* Onboarding Card */}
        <div className="bg-white rounded-2xl border border-olive/10 p-8 shadow-sm">
          <h1 className="text-3xl font-serif font-bold text-olive mb-2">{STEPS[currentStep].title}</h1>
          <p className="text-olive-dark mb-8">Help us personalize your experience</p>

          {/* Step 1: Personal Info */}
          {currentStep === 0 && (
            <div className="space-y-6">
              <div>
                <label htmlFor="age" className="block text-sm font-medium text-olive mb-2">
                  Age
                </label>
                <input
                  id="age"
                  type="number"
                  min="13"
                  max="120"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  className="w-full px-4 py-3 border border-olive/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-olive/20 focus:border-olive transition-colors"
                  placeholder="25"
                />
              </div>

              <div>
                <label htmlFor="sex" className="block text-sm font-medium text-olive mb-2">
                  Gender
                </label>
                <select
                  id="sex"
                  value={formData.sex}
                  onChange={(e) => setFormData({ ...formData, sex: e.target.value })}
                  className="w-full px-4 py-3 border border-olive/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-olive/20 focus:border-olive transition-colors"
                >
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="non-binary">Non-binary</option>
                  <option value="prefer-not-to-say">Prefer not to say</option>
                </select>
              </div>

              <div>
                <label htmlFor="birthday" className="block text-sm font-medium text-olive mb-2">
                  Birthday (Optional)
                </label>
                <input
                  id="birthday"
                  type="date"
                  value={formData.birthday}
                  onChange={(e) => setFormData({ ...formData, birthday: e.target.value })}
                  className="w-full px-4 py-3 border border-olive/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-olive/20 focus:border-olive transition-colors"
                />
              </div>
            </div>
          )}

          {/* Step 2: Travel Habits */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <label htmlFor="travel_frequency" className="block text-sm font-medium text-olive mb-2">
                  How often do you travel?
                </label>
                <select
                  id="travel_frequency"
                  value={formData.travel_frequency}
                  onChange={(e) => setFormData({ ...formData, travel_frequency: e.target.value })}
                  className="w-full px-4 py-3 border border-olive/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-olive/20 focus:border-olive transition-colors"
                >
                  <option value="">Select frequency</option>
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                  <option value="occasionally">Occasionally</option>
                </select>
              </div>

              <div>
                <label htmlFor="travel_reason" className="block text-sm font-medium text-olive mb-2">
                  Main reason for travel?
                </label>
                <select
                  id="travel_reason"
                  value={formData.travel_reason}
                  onChange={(e) => setFormData({ ...formData, travel_reason: e.target.value })}
                  className="w-full px-4 py-3 border border-olive/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-olive/20 focus:border-olive transition-colors"
                >
                  <option value="">Select reason</option>
                  <option value="commute">Commute to work/school</option>
                  <option value="business">Business travel</option>
                  <option value="leisure">Leisure/Tourism</option>
                  <option value="errands">Errands/Shopping</option>
                  <option value="mixed">Mixed purposes</option>
                </select>
              </div>

              <div>
                <label htmlFor="travel_distance" className="block text-sm font-medium text-olive mb-2">
                  Average trip distance?
                </label>
                <select
                  id="travel_distance"
                  value={formData.travel_distance}
                  onChange={(e) => setFormData({ ...formData, travel_distance: e.target.value })}
                  className="w-full px-4 py-3 border border-olive/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-olive/20 focus:border-olive transition-colors"
                >
                  <option value="">Select distance</option>
                  <option value="short">Short (0-5 km)</option>
                  <option value="medium">Medium (5-20 km)</option>
                  <option value="long">Long (20-50 km)</option>
                  <option value="very-long">Very long (50+ km)</option>
                </select>
              </div>
            </div>
          )}

          {/* Step 3: Sustainability Goals */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <label htmlFor="preferred_transport" className="block text-sm font-medium text-olive mb-2">
                  Preferred mode of transport?
                </label>
                <select
                  id="preferred_transport"
                  value={formData.preferred_transport}
                  onChange={(e) => setFormData({ ...formData, preferred_transport: e.target.value })}
                  className="w-full px-4 py-3 border border-olive/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-olive/20 focus:border-olive transition-colors"
                >
                  <option value="">Select transport</option>
                  <option value="car">Car</option>
                  <option value="motorcycle">Motorcycle</option>
                  <option value="bus">Bus</option>
                  <option value="train">Train</option>
                  <option value="bicycle">Bicycle</option>
                  <option value="walking">Walking</option>
                  <option value="jeepney">Jeepney</option>
                  <option value="tricycle">Tricycle</option>
                </select>
              </div>

              <div>
                <label htmlFor="reduce_emissions" className="block text-sm font-medium text-olive mb-2">
                  How committed are you to reducing emissions?
                </label>
                <select
                  id="reduce_emissions"
                  value={formData.reduce_emissions}
                  onChange={(e) => setFormData({ ...formData, reduce_emissions: e.target.value })}
                  className="w-full px-4 py-3 border border-olive/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-olive/20 focus:border-olive transition-colors"
                >
                  <option value="">Select commitment level</option>
                  <option value="very-committed">Very committed - I want to minimize my impact</option>
                  <option value="committed">Committed - I'll make changes when possible</option>
                  <option value="interested">Interested - I want to learn more</option>
                  <option value="curious">Curious - Just exploring options</option>
                </select>
              </div>

              <div className="bg-sage/20 p-6 rounded-lg border border-olive/10">
                <h3 className="font-bold text-olive mb-2">Your Impact Starts Now</h3>
                <p className="text-sm text-olive-dark leading-relaxed">
                  Based on your preferences, we'll provide personalized recommendations to help you reduce your carbon
                  footprint while maintaining your lifestyle.
                </p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-4 mt-8">
            {currentStep > 0 && (
              <button
                onClick={handleBack}
                className="flex-1 py-3 bg-olive/10 text-olive rounded-lg hover:bg-olive/20 transition-colors font-medium inline-flex items-center justify-center gap-2"
              >
                <ArrowLeft className="w-5 h-5" />
                Back
              </button>
            )}
            {currentStep < STEPS.length - 1 ? (
              <button
                onClick={handleNext}
                className="flex-1 py-3 bg-terracotta text-cream rounded-lg hover:bg-terracotta-dark transition-colors font-medium inline-flex items-center justify-center gap-2"
              >
                Next
                <ArrowRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="flex-1 py-3 bg-terracotta text-cream rounded-lg hover:bg-terracotta-dark transition-colors font-medium inline-flex items-center justify-center gap-2"
              >
                Complete Setup
                <ArrowRight className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Skip Option */}
          <button
            onClick={() => navigate("/app/dashboard")}
            className="w-full mt-4 text-olive-dark hover:text-olive transition-colors text-sm"
          >
            Skip for now
          </button>
        </div>
      </div>
    </div>
  )
}
