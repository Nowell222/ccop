"use client"

import { useEffect, useState } from "react"
import { Trophy, TrendingDown, Medal, Award } from "lucide-react"
import { api } from "../lib/api"
import { useAuthStore } from "../store/authStore"

interface LeaderboardEntry {
  rank: number
  username: string
  total_co2_kg: number
  trip_count: number
  is_current_user: boolean
}

export default function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuthStore()

  useEffect(() => {
    fetchLeaderboard()
  }, [])

  const fetchLeaderboard = async () => {
    try {
      const response = await api.get("/analytics/leaderboard")
      setLeaderboard(response.data)
    } catch (error) {
      console.error("Failed to fetch leaderboard:", error)
    } finally {
      setLoading(false)
    }
  }

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-6 h-6 text-yellow-500" />
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />
      case 3:
        return <Award className="w-6 h-6 text-amber-600" />
      default:
        return <span className="text-lg font-bold text-olive">#{rank}</span>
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
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h2 className="text-4xl font-serif font-bold text-olive mb-2">Leaderboard</h2>
        <p className="text-olive-dark">See how you compare with other eco-conscious travelers</p>
      </div>

      {/* Top 3 Podium */}
      {leaderboard.length >= 3 && (
        <div className="grid grid-cols-3 gap-4 mb-8">
          {/* 2nd Place */}
          <div className="flex flex-col items-center pt-12">
            <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-3 border-4 border-gray-400">
              <Medal className="w-10 h-10 text-gray-400" />
            </div>
            <p className="font-bold text-olive mb-1">{leaderboard[1].username}</p>
            <p className="text-sm text-olive-dark mb-2">{leaderboard[1].total_co2_kg.toFixed(1)} kg CO₂</p>
            <div className="w-full bg-gray-100 rounded-t-xl p-4 text-center border-4 border-gray-400">
              <p className="text-3xl font-bold text-gray-600">2</p>
            </div>
          </div>

          {/* 1st Place */}
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 rounded-full bg-yellow-50 flex items-center justify-center mb-3 border-4 border-yellow-500">
              <Trophy className="w-12 h-12 text-yellow-500" />
            </div>
            <p className="font-bold text-olive mb-1">{leaderboard[0].username}</p>
            <p className="text-sm text-olive-dark mb-2">{leaderboard[0].total_co2_kg.toFixed(1)} kg CO₂</p>
            <div className="w-full bg-yellow-50 rounded-t-xl p-6 text-center border-4 border-yellow-500">
              <p className="text-4xl font-bold text-yellow-600">1</p>
            </div>
          </div>

          {/* 3rd Place */}
          <div className="flex flex-col items-center pt-16">
            <div className="w-20 h-20 rounded-full bg-amber-50 flex items-center justify-center mb-3 border-4 border-amber-600">
              <Award className="w-10 h-10 text-amber-600" />
            </div>
            <p className="font-bold text-olive mb-1">{leaderboard[2].username}</p>
            <p className="text-sm text-olive-dark mb-2">{leaderboard[2].total_co2_kg.toFixed(1)} kg CO₂</p>
            <div className="w-full bg-amber-50 rounded-t-xl p-3 text-center border-4 border-amber-600">
              <p className="text-2xl font-bold text-amber-700">3</p>
            </div>
          </div>
        </div>
      )}

      {/* Full Leaderboard */}
      <div className="bg-white rounded-2xl border border-olive/10 overflow-hidden">
        <div className="p-6 border-b border-olive/10">
          <h3 className="text-xl font-serif font-bold text-olive">Rankings</h3>
          <p className="text-sm text-olive-dark">Lower emissions = better rank</p>
        </div>

        <div className="divide-y divide-olive/5">
          {leaderboard.map((entry) => (
            <div
              key={entry.rank}
              className={`p-4 flex items-center justify-between hover:bg-cream/50 transition-colors ${
                entry.is_current_user ? "bg-sage/10" : ""
              }`}
            >
              <div className="flex items-center gap-4 flex-1">
                <div className="w-12 flex items-center justify-center">{getRankIcon(entry.rank)}</div>
                <div className="flex-1">
                  <p className={`font-medium ${entry.is_current_user ? "text-olive font-bold" : "text-olive"}`}>
                    {entry.username}
                    {entry.is_current_user && (
                      <span className="ml-2 text-xs bg-olive text-cream px-2 py-1 rounded">You</span>
                    )}
                  </p>
                  <p className="text-sm text-olive-dark">{entry.trip_count} trips tracked</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-terracotta">{entry.total_co2_kg.toFixed(2)}</p>
                <p className="text-xs text-olive-dark">kg CO₂</p>
              </div>
            </div>
          ))}
        </div>

        {leaderboard.length === 0 && (
          <div className="p-12 text-center">
            <TrendingDown className="w-12 h-12 text-olive/40 mx-auto mb-4" />
            <p className="text-olive-dark">No rankings yet. Start tracking trips to appear on the leaderboard!</p>
          </div>
        )}
      </div>

      {/* Info Card */}
      <div className="mt-6 bg-white rounded-2xl border border-olive/10 p-6">
        <h4 className="font-bold text-olive mb-2">How Rankings Work</h4>
        <p className="text-sm text-olive-dark leading-relaxed">
          The leaderboard ranks users by their total CO₂ emissions. Lower emissions mean a better rank! This encourages
          everyone to choose more sustainable travel options. Keep tracking your trips and making eco-friendly choices
          to improve your position.
        </p>
      </div>
    </div>
  )
}
