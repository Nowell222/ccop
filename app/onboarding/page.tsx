"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function OnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)

  // Step 1: Personal Details
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [age, setAge] = useState("")
  const [sex, setSex] = useState("")
  const [birthday, setBirthday] = useState("")

  // Step 2: Travel Preferences
  const [travelFrequency, setTravelFrequency] = useState("")
  const [travelReason, setTravelReason] = useState("")
  const [travelDistance, setTravelDistance] = useState("")
  const [preferredMode, setPreferredMode] = useState("")
  const [reduceEmissions, setReduceEmissions] = useState("")

  const handleContinue = () => {
    if (step === 1) {
      setStep(2)
    } else if (step === 2) {
      setLoading(true)
      setTimeout(() => {
        setStep(3)
        setLoading(false)
        setTimeout(() => {
          router.push("/dashboard")
        }, 2000)
      }, 1000)
    }
  }

  if (step === 3) {
    return (
      <div className="min-h-screen bg-[#F5F5DC] flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="w-20 h-20 bg-[#4CAF50] rounded-full flex items-center justify-center mx-auto">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="font-serif text-3xl font-bold text-[#556B2F]">You're all set!</h2>
          <p className="text-[#556B2F] text-lg">
            Start your journey towards sustainable travel with Carbon Copy. Every step counts!
          </p>
          <div className="text-6xl">🌳</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F5F5DC] flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="font-serif text-4xl font-bold text-[#556B2F]">Carbon</h1>
          <div className="text-2xl">🌳</div>
        </div>

        {/* Form */}
        <div className="bg-white p-8 rounded-3xl shadow-lg space-y-6">
          {step === 1 ? (
            <>
              <div className="text-center space-y-1">
                <h2 className="text-2xl font-bold text-[#556B2F]">Personal details</h2>
                <p className="text-sm text-[#556B2F]/70">Setting up your green journey... Almost there</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-[#556B2F] font-medium">
                    First Name
                  </Label>
                  <Input
                    id="firstName"
                    placeholder="Enter your first name here"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="border-[#556B2F]/20 focus:border-[#556B2F] rounded-xl"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-[#556B2F] font-medium">
                    Last Name
                  </Label>
                  <Input
                    id="lastName"
                    placeholder="Enter your last name here"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="border-[#556B2F]/20 focus:border-[#556B2F] rounded-xl"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="age" className="text-[#556B2F] font-medium">
                    Age
                  </Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="Enter your age here"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="border-[#556B2F]/20 focus:border-[#556B2F] rounded-xl"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sex" className="text-[#556B2F] font-medium">
                    Sex
                  </Label>
                  <Select value={sex} onValueChange={setSex}>
                    <SelectTrigger className="border-[#556B2F]/20 focus:border-[#556B2F] rounded-xl">
                      <SelectValue placeholder="Select your sex" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                      <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="birthday" className="text-[#556B2F] font-medium">
                    Birthday
                  </Label>
                  <Input
                    id="birthday"
                    type="date"
                    placeholder="MM/DD/YY"
                    value={birthday}
                    onChange={(e) => setBirthday(e.target.value)}
                    className="border-[#556B2F]/20 focus:border-[#556B2F] rounded-xl"
                    required
                  />
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="text-center space-y-1">
                <h2 className="text-2xl font-bold text-[#556B2F]">Travel & Lifestyle Preferences</h2>
                <p className="text-sm text-[#556B2F]/70">Almost ready to track your eco-impact!</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-[#556B2F] font-medium">How often do you travel?</Label>
                  <Select value={travelFrequency} onValueChange={setTravelFrequency}>
                    <SelectTrigger className="border-[#556B2F]/20 rounded-xl">
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="rarely">Rarely</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-[#556B2F] font-medium">What is your primary reason for travel?</Label>
                  <Select value={travelReason} onValueChange={setTravelReason}>
                    <SelectTrigger className="border-[#556B2F]/20 rounded-xl">
                      <SelectValue placeholder="Select reason" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="work">Work/Commute</SelectItem>
                      <SelectItem value="leisure">Leisure</SelectItem>
                      <SelectItem value="education">Education</SelectItem>
                      <SelectItem value="errands">Errands</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-[#556B2F] font-medium">How far do you usually travel?</Label>
                  <Select value={travelDistance} onValueChange={setTravelDistance}>
                    <SelectTrigger className="border-[#556B2F]/20 rounded-xl">
                      <SelectValue placeholder="Select distance" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="short">Short (&lt;5 km)</SelectItem>
                      <SelectItem value="medium">Medium (5-20 km)</SelectItem>
                      <SelectItem value="long">Long (20-50 km)</SelectItem>
                      <SelectItem value="very-long">Very Long (&gt;50 km)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-[#556B2F] font-medium">What is your preferred mode of travel?</Label>
                  <Select value={preferredMode} onValueChange={setPreferredMode}>
                    <SelectTrigger className="border-[#556B2F]/20 rounded-xl">
                      <SelectValue placeholder="Select mode" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="walking">Walking</SelectItem>
                      <SelectItem value="bicycle">Bicycle</SelectItem>
                      <SelectItem value="motorcycle">Motorcycle</SelectItem>
                      <SelectItem value="car">Car</SelectItem>
                      <SelectItem value="public">Public Transport</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="text-[#556B2F] font-medium">
                    Do you actively try to reduce your travel emissions?
                  </Label>
                  <Select value={reduceEmissions} onValueChange={setReduceEmissions}>
                    <SelectTrigger className="border-[#556B2F]/20 rounded-xl">
                      <SelectValue placeholder="Select answer" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="yes">Yes, always</SelectItem>
                      <SelectItem value="sometimes">Sometimes</SelectItem>
                      <SelectItem value="no">Not really</SelectItem>
                      <SelectItem value="learning">Just learning</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </>
          )}

          <div className="flex gap-4">
            {step === 2 && (
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep(1)}
                className="flex-1 border-[#556B2F] text-[#556B2F] hover:bg-[#556B2F]/5 rounded-full py-6"
              >
                RETURN
              </Button>
            )}
            <Button
              onClick={handleContinue}
              disabled={loading}
              className="flex-1 bg-[#D2691E] hover:bg-[#B8571A] text-white font-semibold rounded-full py-6"
            >
              {loading ? "Saving..." : step === 1 ? "CONTINUE" : "SUBMIT"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
