"use client"

import type React from "react"
import { useState } from "react"
import { X, MapPin, Calendar, Car, Save } from "lucide-react"
import { api } from "../lib/api"

interface AddTripModalProps {
  onClose: () => void
  onTripAdded: (trip: any) => void
}

export default function AddTripModal({ onClose, onTripAdded }: AddTripModalProps) {
  const [formData, setFormData] = useState({
    origin: "",
    destination: "",
    distance_km: "",
    transport_mode: "",
    trip_date: new Date().toISOString().split("T")[0],
    notes: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const response = await api.post("/trips", {
        ...formData,
        distance_km: Number.parseFloat(formData.distance_km),
      })
      onTripAdded(response.data)
    } catch (err: any) {
      setError(err.response?.data?.detail || "Failed to add trip")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-olive/10 p-6 flex items-center justify-between">
          <h3 className="text-2xl font-serif font-bold text-olive">Add New Trip</h3>
          <button onClick={onClose} className="p-2 hover:bg-olive/10 rounded-lg transition-colors">
            <X className="w-6 h-6 text-olive" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {error && <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-800 text-sm">{error}</div>}

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="origin" className="block text-sm font-medium text-olive mb-2">
                <MapPin className="w-4 h-4 inline mr-1" />
                Origin
              </label>
              <input
                id="origin"
                type="text"
                required
                value={formData.origin}
                onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
                className="w-full px-4 py-3 border border-olive/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-olive/20 focus:border-olive transition-colors"
                placeholder="e.g., Manila"
              />
            </div>

            <div>
              <label htmlFor="destination" className="block text-sm font-medium text-olive mb-2">
                <MapPin className="w-4 h-4 inline mr-1" />
                Destination
              </label>
              <input
                id="destination"
                type="text"
                required
                value={formData.destination}
                onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                className="w-full px-4 py-3 border border-olive/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-olive/20 focus:border-olive transition-colors"
                placeholder="e.g., Quezon City"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="distance_km" className="block text-sm font-medium text-olive mb-2">
                Distance (km)
              </label>
              <input
                id="distance_km"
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
              <label htmlFor="trip_date" className="block text-sm font-medium text-olive mb-2">
                <Calendar className="w-4 h-4 inline mr-1" />
                Trip Date
              </label>
              <input
                id="trip_date"
                type="date"
                required
                value={formData.trip_date}
                onChange={(e) => setFormData({ ...formData, trip_date: e.target.value })}
                className="w-full px-4 py-3 border border-olive/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-olive/20 focus:border-olive transition-colors"
              />
            </div>
          </div>

          <div>
            <label htmlFor="transport_mode" className="block text-sm font-medium text-olive mb-2">
              <Car className="w-4 h-4 inline mr-1" />
              Transport Mode
            </label>
            <select
              id="transport_mode"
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

          <div>
            <label htmlFor="notes" className="block text-sm font-medium text-olive mb-2">
              Notes (Optional)
            </label>
            <textarea
              id="notes"
              rows={3}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full px-4 py-3 border border-olive/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-olive/20 focus:border-olive transition-colors resize-none"
              placeholder="Add any additional details about this trip..."
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-olive/20 text-olive rounded-lg hover:bg-olive/5 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-6 py-3 bg-terracotta text-cream rounded-lg hover:bg-terracotta-dark transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
            >
              <Save className="w-5 h-5" />
              {loading ? "Adding..." : "Add Trip"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
