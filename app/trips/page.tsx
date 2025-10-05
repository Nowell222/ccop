"use client"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function TripsPage() {
  const router = useRouter()

  const trips = [
    {
      id: 1,
      location: "Laiya, San Juan, Batangas",
      date: "April 16, 2025",
      emissions: "6.00 kg",
      distance: "50 km",
      mode: "Tricycle, Jeepney",
    },
    {
      id: 2,
      location: "Putingbuhangin, San Juan, Batangas",
      date: "April 1, 2025",
      emissions: "2.16 kg",
      distance: "25 km",
      mode: "Tricycle",
    },
  ]

  return (
    <div className="min-h-screen bg-[#F5F5DC] pb-24">
      {/* Header */}
      <div className="bg-white border-b border-[#556B2F]/10 p-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Button variant="ghost" size="icon" onClick={() => router.back()} className="text-[#556B2F]">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Button>
          <h1 className="font-serif text-xl font-bold text-[#556B2F]">Travel History</h1>
          <div className="w-10" />
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        <div>
          <h2 className="text-xl font-bold text-[#556B2F]">Hey User</h2>
          <p className="text-[#556B2F]/70">Here are the full details of your travel history</p>
        </div>

        {/* Trips List */}
        <div className="space-y-4">
          {trips.map((trip) => (
            <Card key={trip.id} className="p-6 bg-white rounded-3xl shadow-lg border-0">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-[#556B2F] text-lg">{trip.location}</h3>
                  <p className="text-sm text-[#556B2F]/70">{trip.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-[#D2691E]">{trip.emissions}</p>
                  <p className="text-xs text-[#556B2F]/70">CO₂ Emission</p>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#556B2F]/70">Distance Traveled:</span>
                  <span className="font-medium text-[#556B2F]">{trip.distance}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#556B2F]/70">Mode of Transportation:</span>
                  <span className="font-medium text-[#556B2F]">{trip.mode}</span>
                </div>
              </div>
              <Button variant="link" className="text-[#D2691E] mt-4 p-0">
                View full Details →
              </Button>
            </Card>
          ))}
        </div>

        {trips.length === 0 && (
          <div className="text-center py-12">
            <p className="text-[#556B2F]/70">No travel history yet.</p>
          </div>
        )}
      </div>
    </div>
  )
}
