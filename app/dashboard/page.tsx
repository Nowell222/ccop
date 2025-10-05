"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

export default function DashboardPage() {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const monthlyData = [
    { month: "Jan", emissions: 0 },
    { month: "Feb", emissions: 0 },
    { month: "Mar", emissions: 2.16 },
    { month: "Apr", emissions: 6.16 },
  ]

  const recentTrips = [
    {
      location: "Laiya, San Juan, Batangas",
      date: "April 16",
      emissions: "6.00 kg",
    },
    {
      location: "Putingbuhangin, San Juan, Batangas",
      date: "April 1",
      emissions: "2.16 kg",
    },
  ]

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-[#F5F5DC]">
      {/* Header */}
      <div className="bg-white border-b border-[#556B2F]/10 p-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <h1 className="font-serif text-2xl font-bold text-[#556B2F]">Carbon</h1>
          <Button variant="ghost" size="icon" className="text-[#556B2F]">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        {/* Welcome */}
        <div>
          <h2 className="text-2xl font-bold text-[#556B2F]">Welcome Back, User!</h2>
          <p className="text-[#556B2F]/70">Make every journey greener.</p>
        </div>

        {/* Carbon Footprint Summary */}
        <Card className="p-6 bg-white rounded-3xl shadow-lg border-0">
          <h3 className="text-lg font-bold text-[#556B2F] mb-2">Carbon Footprint Summary</h3>
          <div className="text-4xl font-bold text-[#D2691E] mb-1">6.16 kg</div>
          <p className="text-sm text-[#556B2F]/70 mb-6">this month</p>

          <h4 className="text-sm font-semibold text-[#556B2F] mb-4">Monthly Comparison</h4>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#556B2F20" />
              <XAxis dataKey="month" stroke="#556B2F" />
              <YAxis stroke="#556B2F" />
              <Tooltip />
              <Bar dataKey="emissions" fill="#D2691E" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Recent Travel History */}
        <Card className="p-6 bg-white rounded-3xl shadow-lg border-0">
          <h3 className="text-lg font-bold text-[#556B2F] mb-4">Recent Travel History</h3>
          <div className="space-y-4">
            {recentTrips.map((trip, index) => (
              <div
                key={index}
                className="flex justify-between items-start pb-4 border-b border-[#556B2F]/10 last:border-0"
              >
                <div>
                  <p className="font-medium text-[#556B2F]">{trip.location}</p>
                  <p className="text-sm text-[#556B2F]/70">{trip.date}</p>
                </div>
                <p className="font-bold text-[#D2691E]">{trip.emissions}</p>
              </div>
            ))}
          </div>
          <Button variant="link" className="text-[#D2691E] mt-4 p-0" onClick={() => router.push("/trips")}>
            View full History →
          </Button>
        </Card>

        {/* Smartwatch Sync Status */}
        <Card className="p-6 bg-gradient-to-br from-[#E8F5E9] to-white rounded-3xl shadow-lg border-0">
          <h3 className="text-lg font-bold text-[#556B2F] mb-4">Smartwatch Sync Status</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#4CAF50] rounded-full flex items-center justify-center">
                  <span className="text-white text-xl">🚶</span>
                </div>
                <div>
                  <p className="font-medium text-[#556B2F]">Walking</p>
                  <p className="text-sm text-[#556B2F]/70">April 12 • 7.7 km • 10,000 steps</p>
                </div>
              </div>
              <p className="font-bold text-[#4CAF50]">-1.85kg CO₂</p>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#4CAF50] rounded-full flex items-center justify-center">
                  <span className="text-white text-xl">🚴</span>
                </div>
                <div>
                  <p className="font-medium text-[#556B2F]">Cycling</p>
                  <p className="text-sm text-[#556B2F]/70">April 12 • 5 km</p>
                </div>
              </div>
              <p className="font-bold text-[#4CAF50]">-1.2kg CO₂</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#556B2F]/10 p-4">
        <div className="max-w-4xl mx-auto flex justify-around">
          <Button variant="ghost" className="flex flex-col items-center gap-1 text-[#D2691E]">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
            </svg>
            <span className="text-xs">Home</span>
          </Button>
          <Button
            variant="ghost"
            className="flex flex-col items-center gap-1 text-[#556B2F]/50"
            onClick={() => router.push("/calculator")}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
              />
            </svg>
            <span className="text-xs">Calculator</span>
          </Button>
          <Button
            variant="ghost"
            className="flex flex-col items-center gap-1 text-[#556B2F]/50"
            onClick={() => router.push("/trips")}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
            <span className="text-xs">Trips</span>
          </Button>
          <Button
            variant="ghost"
            className="flex flex-col items-center gap-1 text-[#556B2F]/50"
            onClick={() => router.push("/profile")}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
            <span className="text-xs">Profile</span>
          </Button>
        </div>
      </div>
    </div>
  )
}
