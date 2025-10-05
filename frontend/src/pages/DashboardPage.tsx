"use client"

import { useEffect, useState } from "react"
import { Leaf, TrendingDown, MapPin, Calendar } from "lucide-react"
import { api } from "../lib/api"
import { formatDistanceToNow } from "date-fns"

interface DashboardData {
  last_30_days: {
    total_co2_kg: number
    trip_count: number
  }
  all_time: {
    total_co2_kg: number
    trip_count: number
    tree_equivalent: number
  }
  recent_trips: Array<{
    id: number
    origin: string
    destination: string
    co2_emission_kg: number
    trip_date: string
    transport_mode: string
  }>
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const response = await api.get("/analytics/dashboard")
      setData(response.data)
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-olive border-t-transparent"></div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h2 className="text-4xl font-serif font-bold text-olive mb-2">Dashboard</h2>
        <p className="text-olive-dark">Your carbon footprint overview</p>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-2xl border border-olive/10 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-full bg-terracotta/10 flex items-center justify-center">
              <TrendingDown className="w-6 h-6 text-terracotta" />
            </div>
          </div>
          <p className="text-sm text-olive-dark mb-1">Last 30 Days</p>
          <p className="text-3xl font-bold text-olive mb-1">
            {data?.last_30_days.total_co2_kg.toFixed(1) || "0"} kg
          </p>
          <p className="text-xs text-olive-dark">CO₂ emissions</p>
        </div>

        <div className="bg-white rounded-2xl border border-olive/10 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-full bg-olive/10 flex items-center justify-center">
              <MapPin className="w-6 h-6 text-olive" />
            </div>
          </div>
          <p className="text-sm text-olive-dark mb-1">Total Trips</p>
          <p className="text-3xl font-bold text-olive mb-1">{data?.all_time.trip_count || 0}</p>
          <p className="text-xs text-olive-dark">All time</p>
        </div>

        <div className="bg-white rounded-2xl border border-olive/10 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-full bg-sage/30 flex items-center justify-center">
              <Leaf className="w-6 h-6 text-olive" />
            </div>
          </div>
          <p className="text-sm text-olive-dark mb-1">Tree Equivalent</p>
          <p className="text-3xl font-bold text-olive mb-1">
            {data?.all_time.tree_equivalent.toFixed(1) || "0"}
          </p>
          <p className="text-xs text-olive-dark">Trees needed per year</p>
        </div>

        <div className="bg-white rounded-2xl border border-olive/10 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-full bg-terracotta/10 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-terracotta" />
            </div>
          </div>
          <p className="text-sm text-olive-dark mb-1">Recent Trips</p>
          <p className="text-3xl font-bold text-olive mb-1">{data?.last_30_days.trip_count || 0}</p>
          <p className="text-xs text-olive-dark">This month</p>
        </div>
      </div>

      {/* Recent Trips */}
      <div className="bg-white rounded-2xl border border-olive/10 p-6">
        <h3 className="text-2xl font-serif font-bold text-olive mb-6">Recent Trips</h3>

        {data?.recent_trips && data.recent_trips.length > 0 ? (
          <div className="space-y-4">
            {data.recent_trips.map((trip) => (
              <div
                key={trip.id}
                className="flex items-center justify-between p-4 bg-cream/50 rounded-lg border border-olive/10 hover:border-olive/20 transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin className="w-4 h-4 text-olive" />
                    <p className="font-medium text-olive">
                      {trip.origin} → {trip.destination}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-olive-dark">
                    <span className="capitalize">{trip.transport_mode.replace("_", " ")}</span>
                    <span>•</span>
                    <span>{formatDistanceToNow(new Date(trip.trip_date), { addSuffix: true })}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-terracotta">{trip.co2_emission_kg.toFixed(2)} kg</p>
                  <p className="text-xs text-olive-dark">CO₂</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full bg-olive/10 flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-olive/40" />
            </div>
            <p className="text-olive-dark mb-2">No trips yet</p>
            <p className="text-sm text-olive-dark/60">Start tracking your trips to see them here</p>
          </div>
        )}
      </div>
    </div>
  )
}
