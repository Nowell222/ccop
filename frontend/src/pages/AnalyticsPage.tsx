"use client"

import { useEffect, useState } from "react"
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { api } from "../lib/api"
import { TrendingUp, Calendar, Car } from "lucide-react"

interface EmissionSummary {
  total_co2_kg: number
  total_trips: number
  average_co2_per_trip: number
  tree_equivalent: number
  current_month_co2_kg: number
}

interface MonthlyData {
  month: number
  total_co2_kg: number
  trip_count: number
}

interface TransportData {
  transport_mode: string
  total_co2_kg: number
  trip_count: number
}

const COLORS = ["#556B2F", "#E07856", "#9CAF88", "#3D4F21", "#C86543"]

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

export default function AnalyticsPage() {
  const [summary, setSummary] = useState<EmissionSummary | null>(null)
  const [monthlyData, setMonthlyData] = useState<MonthlyData[]>([])
  const [transportData, setTransportData] = useState<TransportData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAnalytics()
  }, [])

  const fetchAnalytics = async () => {
    try {
      const [summaryRes, monthlyRes, transportRes] = await Promise.all([
        api.get("/emissions/summary"),
        api.get("/emissions/monthly"),
        api.get("/emissions/by-transport"),
      ])

      setSummary(summaryRes.data)
      setMonthlyData(monthlyRes.data)
      setTransportData(transportRes.data)
    } catch (error) {
      console.error("Failed to fetch analytics:", error)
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

  const monthlyChartData = monthlyData.map((item) => ({
    month: MONTH_NAMES[item.month - 1],
    emissions: Number.parseFloat(item.total_co2_kg.toFixed(2)),
    trips: item.trip_count,
  }))

  const transportChartData = transportData.map((item) => ({
    name: item.transport_mode.replace("_", " "),
    value: Number.parseFloat(item.total_co2_kg.toFixed(2)),
    trips: item.trip_count,
  }))

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h2 className="text-4xl font-serif font-bold text-olive mb-2">Analytics</h2>
        <p className="text-olive-dark">Detailed insights into your carbon footprint</p>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl border border-olive/10 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-terracotta/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-terracotta" />
            </div>
            <h3 className="font-bold text-olive">Total Emissions</h3>
          </div>
          <p className="text-3xl font-bold text-olive mb-1">{summary?.total_co2_kg.toFixed(1) || "0"} kg</p>
          <p className="text-sm text-olive-dark">Across {summary?.total_trips || 0} trips</p>
        </div>

        <div className="bg-white rounded-2xl border border-olive/10 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-olive/10 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-olive" />
            </div>
            <h3 className="font-bold text-olive">This Month</h3>
          </div>
          <p className="text-3xl font-bold text-olive mb-1">{summary?.current_month_co2_kg.toFixed(1) || "0"} kg</p>
          <p className="text-sm text-olive-dark">Current month emissions</p>
        </div>

        <div className="bg-white rounded-2xl border border-olive/10 p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-sage/30 flex items-center justify-center">
              <Car className="w-5 h-5 text-olive" />
            </div>
            <h3 className="font-bold text-olive">Average per Trip</h3>
          </div>
          <p className="text-3xl font-bold text-olive mb-1">{summary?.average_co2_per_trip.toFixed(2) || "0"} kg</p>
          <p className="text-sm text-olive-dark">Per journey</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* Monthly Emissions Chart */}
        <div className="bg-white rounded-2xl border border-olive/10 p-6">
          <h3 className="text-xl font-serif font-bold text-olive mb-6">Monthly Emissions</h3>
          {monthlyChartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#556B2F20" />
                <XAxis dataKey="month" stroke="#556B2F" />
                <YAxis stroke="#556B2F" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#F5F5DC",
                    border: "1px solid #556B2F20",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="emissions" fill="#E07856" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[300px] flex items-center justify-center text-olive-dark">No data available</div>
          )}
        </div>

        {/* Transport Mode Distribution */}
        <div className="bg-white rounded-2xl border border-olive/10 p-6">
          <h3 className="text-xl font-serif font-bold text-olive mb-6">Emissions by Transport</h3>
          {transportChartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={transportChartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {transportChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#F5F5DC",
                    border: "1px solid #556B2F20",
                    borderRadius: "8px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[300px] flex items-center justify-center text-olive-dark">No data available</div>
          )}
        </div>
      </div>

      {/* Transport Mode Breakdown Table */}
      <div className="bg-white rounded-2xl border border-olive/10 p-6">
        <h3 className="text-xl font-serif font-bold text-olive mb-6">Transport Mode Breakdown</h3>
        {transportData.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-olive/10">
                  <th className="text-left py-3 px-4 text-olive font-medium">Transport Mode</th>
                  <th className="text-right py-3 px-4 text-olive font-medium">Total CO₂ (kg)</th>
                  <th className="text-right py-3 px-4 text-olive font-medium">Trip Count</th>
                  <th className="text-right py-3 px-4 text-olive font-medium">Avg per Trip (kg)</th>
                </tr>
              </thead>
              <tbody>
                {transportData.map((item, index) => (
                  <tr key={index} className="border-b border-olive/5 hover:bg-cream/50 transition-colors">
                    <td className="py-3 px-4 text-olive capitalize">{item.transport_mode.replace("_", " ")}</td>
                    <td className="py-3 px-4 text-right text-olive font-medium">{item.total_co2_kg.toFixed(2)}</td>
                    <td className="py-3 px-4 text-right text-olive-dark">{item.trip_count}</td>
                    <td className="py-3 px-4 text-right text-terracotta font-medium">
                      {(item.total_co2_kg / item.trip_count).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12 text-olive-dark">No transport data available</div>
        )}
      </div>
    </div>
  )
}
