"use client"

import { useEffect, useState } from "react"
import { Plus, MapPin, Calendar, Trash2, Filter } from "lucide-react"
import { api } from "../lib/api"
import { formatDistanceToNow } from "date-fns"
import AddTripModal from "../components/AddTripModal"

interface Trip {
  id: number
  origin: string
  destination: string
  distance_km: number
  transport_mode: string
  co2_emission_kg: number
  trip_date: string
  notes?: string
}

export default function TripsPage() {
  const [trips, setTrips] = useState<Trip[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)
  const [filterMode, setFilterMode] = useState<string>("all")

  useEffect(() => {
    fetchTrips()
  }, [])

  const fetchTrips = async () => {
    try {
      const response = await api.get("/trips")
      setTrips(response.data)
    } catch (error) {
      console.error("Failed to fetch trips:", error)
    } finally {
      setLoading(false)
    }
  }

  const deleteTrip = async (id: number) => {
    if (!confirm("Are you sure you want to delete this trip?")) return

    try {
      await api.delete(`/trips/${id}`)
      setTrips(trips.filter((trip) => trip.id !== id))
    } catch (error) {
      console.error("Failed to delete trip:", error)
      alert("Failed to delete trip")
    }
  }

  const handleTripAdded = (newTrip: Trip) => {
    setTrips([newTrip, ...trips])
    setShowAddModal(false)
  }

  const filteredTrips = filterMode === "all" ? trips : trips.filter((trip) => trip.transport_mode === filterMode)

  const transportModes = Array.from(new Set(trips.map((trip) => trip.transport_mode)))

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-olive border-t-transparent"></div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-4xl font-serif font-bold text-olive mb-2">My Trips</h2>
          <p className="text-olive-dark">Track and manage your travel history</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="px-6 py-3 bg-olive text-cream rounded-lg hover:bg-olive-dark transition-colors inline-flex items-center gap-2 font-medium"
        >
          <Plus className="w-5 h-5" />
          Add Trip
        </button>
      </div>

      {/* Filter Bar */}
      {trips.length > 0 && (
        <div className="bg-white rounded-2xl border border-olive/10 p-4 mb-6">
          <div className="flex items-center gap-3 flex-wrap">
            <Filter className="w-5 h-5 text-olive" />
            <button
              onClick={() => setFilterMode("all")}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filterMode === "all" ? "bg-olive text-cream" : "bg-cream text-olive hover:bg-olive/10"
              }`}
            >
              All Trips
            </button>
            {transportModes.map((mode) => (
              <button
                key={mode}
                onClick={() => setFilterMode(mode)}
                className={`px-4 py-2 rounded-lg transition-colors capitalize ${
                  filterMode === mode ? "bg-olive text-cream" : "bg-cream text-olive hover:bg-olive/10"
                }`}
              >
                {mode.replace("_", " ")}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Trips List */}
      {filteredTrips.length > 0 ? (
        <div className="space-y-4">
          {filteredTrips.map((trip) => (
            <div
              key={trip.id}
              className="bg-white rounded-2xl border border-olive/10 p-6 hover:border-olive/20 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-olive/10 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-olive" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-olive">
                        {trip.origin} → {trip.destination}
                      </h3>
                      <p className="text-sm text-olive-dark capitalize">
                        {trip.transport_mode.replace("_", " ")} • {trip.distance_km.toFixed(1)} km
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 text-sm text-olive-dark ml-13">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDistanceToNow(new Date(trip.trip_date), { addSuffix: true })}</span>
                    </div>
                    {trip.notes && (
                      <div className="flex items-center gap-2">
                        <span className="text-olive-dark/60">Note:</span>
                        <span>{trip.notes}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-2xl font-bold text-terracotta">{trip.co2_emission_kg.toFixed(2)}</p>
                    <p className="text-sm text-olive-dark">kg CO₂</p>
                  </div>
                  <button
                    onClick={() => deleteTrip(trip.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete trip"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-olive/10 p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-olive/10 flex items-center justify-center mx-auto mb-4">
            <MapPin className="w-8 h-8 text-olive/40" />
          </div>
          <h3 className="text-xl font-bold text-olive mb-2">
            {filterMode === "all" ? "No trips yet" : "No trips found"}
          </h3>
          <p className="text-olive-dark mb-6">
            {filterMode === "all"
              ? "Start tracking your trips to see your carbon footprint"
              : "Try a different filter to see more trips"}
          </p>
          {filterMode === "all" && (
            <button
              onClick={() => setShowAddModal(true)}
              className="px-6 py-3 bg-terracotta text-cream rounded-lg hover:bg-terracotta-dark transition-colors inline-flex items-center gap-2 font-medium"
            >
              <Plus className="w-5 h-5" />
              Add Your First Trip
            </button>
          )}
        </div>
      )}

      {/* Add Trip Modal */}
      {showAddModal && <AddTripModal onClose={() => setShowAddModal(false)} onTripAdded={handleTripAdded} />}
    </div>
  )
}
