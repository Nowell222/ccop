"use client"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function ProfilePage() {
  const router = useRouter()

  const userStats = {
    name: "Christian James Aguila",
    memberSince: "March 2025",
    travelerType: "Occasional Explorer",
    totalTrips: 4,
    totalEmissions: 8.32,
    thisMonth: 6.16,
    lastMonth: 2.16,
  }

  const monthlyBreakdown = [
    { month: "March", trips: 2, emissions: 2.16 },
    { month: "April", trips: 2, emissions: 6.16 },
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
          <h1 className="font-serif text-xl font-bold text-[#556B2F]">Profile</h1>
          <Button variant="ghost" size="sm" className="text-[#D2691E]" onClick={() => router.push("/")}>
            Sign out
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        {/* User Profile Card */}
        <Card className="p-6 bg-white rounded-3xl shadow-lg border-0">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-[#556B2F] to-[#4CAF50] rounded-full flex items-center justify-center text-white text-3xl font-bold">
              {userStats.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#556B2F]">{userStats.name}</h2>
              <p className="text-sm text-[#556B2F]/70">Member Since: {userStats.memberSince}</p>
            </div>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-2 border-b border-[#556B2F]/10">
              <span className="text-[#556B2F]/70">Traveler Type:</span>
              <span className="font-medium text-[#556B2F]">{userStats.travelerType}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-[#556B2F]/10">
              <span className="text-[#556B2F]/70">Total Trips Logged:</span>
              <span className="font-medium text-[#556B2F]">{userStats.totalTrips} trips</span>
            </div>
            <div className="flex justify-between py-2 border-b border-[#556B2F]/10">
              <span className="text-[#556B2F]/70">Total Carbon Emissions:</span>
              <span className="font-medium text-[#D2691E]">{userStats.totalEmissions} kg CO₂</span>
            </div>
            <div className="flex justify-between py-2 border-b border-[#556B2F]/10">
              <span className="text-[#556B2F]/70">This Month (April):</span>
              <span className="font-medium text-[#D2691E]">{userStats.thisMonth} kg CO₂</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-[#556B2F]/70">Last Month (March):</span>
              <span className="font-medium text-[#556B2F]">{userStats.lastMonth} kg CO₂</span>
            </div>
          </div>
        </Card>

        {/* Achievement Badge */}
        <Card className="p-6 bg-gradient-to-br from-[#E8F5E9] to-white rounded-3xl shadow-lg border-0 text-center">
          <div className="text-5xl mb-3">🌟</div>
          <p className="text-[#556B2F] font-medium mb-2">
            You're emitting &lt;25% of what the average commuter contributes monthly!
          </p>
          <p className="text-sm text-[#556B2F]/70">
            Great job keeping emissions low - keep it up with sustainable travel modes!
          </p>
        </Card>

        {/* Monthly Breakdown */}
        <Card className="p-6 bg-white rounded-3xl shadow-lg border-0">
          <h3 className="text-lg font-bold text-[#556B2F] mb-4">Monthly Emissions Breakdown</h3>
          <div className="space-y-3">
            {monthlyBreakdown.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center py-3 border-b border-[#556B2F]/10 last:border-0"
              >
                <div>
                  <p className="font-medium text-[#556B2F]">{item.month}</p>
                  <p className="text-sm text-[#556B2F]/70">{item.trips} trips</p>
                </div>
                <p className="text-xl font-bold text-[#D2691E]">{item.emissions} kg</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Settings */}
        <Card className="p-6 bg-white rounded-3xl shadow-lg border-0">
          <h3 className="text-lg font-bold text-[#556B2F] mb-4">Settings</h3>
          <div className="space-y-3">
            <Button variant="ghost" className="w-full justify-start text-[#556B2F] hover:bg-[#556B2F]/5">
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              Edit Profile
            </Button>
            <Button variant="ghost" className="w-full justify-start text-[#556B2F] hover:bg-[#556B2F]/5">
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              Connect to Smartwatch
            </Button>
            <Button variant="ghost" className="w-full justify-start text-[#556B2F] hover:bg-[#556B2F]/5">
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              About Us
            </Button>
            <Button variant="ghost" className="w-full justify-start text-[#556B2F] hover:bg-[#556B2F]/5">
              <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              Privacy Policy
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
