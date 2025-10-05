"use client"

import { useState } from "react"
import { Calendar, Plus, MapPin, Bike, Car, Bus, Train, Footprints } from "lucide-react"

interface ScheduledTrip {
  id: string
  location: string
  date: string
  distance: number
  expectedEmission: number
  transportMode: string
}

export default function ScheduledTravelPage() {
  const [scheduledTrips, setScheduledTrips] = useState<ScheduledTrip[]>([
    {
      id: "1",
      location: "Balai Ising Resort",
      date: "May 2, 2025",
      distance: 1.6,
      expectedEmission: 0.0,
      transportMode: "Bicycle",
    },
    {
      id: "2",
      location: "Lobo, Batangas",
      date: "August 18, 2025",
      distance: 50,
      expectedEmission: 4.0,
      transportMode: "Car",
    },
  ])
  const [showAddModal, setShowAddModal] = useState(false)

  const getTransportIcon = (mode: string) => {
    switch (mode.toLowerCase()) {
      case "bicycle":
        return <Bike className="w-5 h-5" />
      case "car":
        return <Car className="w-5 h-5" />
      case "bus":
      case "jeepney":
        return <Bus className="w-5 h-5" />
      case "train":
        return <Train className="w-5 h-5" />
      case "walking":
        return <Footprints className="w-5 h-5" />
      default:
        return <MapPin className="w-5 h-5" />
    }
  }

  return (
    <div className="min-h-screen bg-cream pb-20">
      {/* Header */}
      <div className="bg-olive text-cream p-6 shadow-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Calendar className="w-6 h-6" />
            <h1 className="text-2xl font-serif font-bold">Scheduled Travel</h1>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-terracotta text-white p-2 rounded-full hover:bg-terracotta/90 transition-colors"
          >
            <Plus className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-sm text-gray-600 mb-4">Hey User</p>
        <p className="text-gray-700 mb-6">Here are the full details of your scheduled travel</p>

        {/* Scheduled Trips */}
        <div className="space-y-4 mb-8">
          {scheduledTrips.map((trip) => (
            <div key={trip.id} className="bg-white rounded-xl p-4 shadow-md border-l-4 border-olive">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  {getTransportIcon(trip.transportMode)}
                  <div>
                    <h3 className="font-semibold text-gray-900">{trip.location}</h3>
                    <p className="text-sm text-gray-500">{trip.date}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="bg-cream/50 rounded-lg p-3">
                  <p className="text-xs text-gray-600 mb-1">Total Distance to travel</p>
                  <p className="text-lg font-bold text-olive">{trip.distance} km</p>
                </div>
                <div className="bg-cream/50 rounded-lg p-3">
                  <p className="text-xs text-gray-600 mb-1">Expected CO₂ Emission</p>
                  <p className="text-lg font-bold text-terracotta">{trip.expectedEmission} kg</p>
                </div>
              </div>

              <button className="w-full mt-4 text-sm text-olive font-medium hover:text-olive/80">
                View full Details →
              </button>
            </div>
          ))}

          {scheduledTrips.length === 0 && (
            <div className="text-center py-12">
              <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No scheduled trips yet</p>
              <p className="text-sm text-gray-400 mt-2">Add your upcoming travels to track expected emissions</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
