"use client"

import type React from "react"

import { useState } from "react"
import { User, Mail, Calendar, Save, AlertCircle, CheckCircle } from "lucide-react"
import { useAuthStore } from "../store/authStore"
import { api } from "../lib/api"

export default function ProfilePage() {
  const { user, updateUser } = useAuthStore()
  const [formData, setFormData] = useState({
    first_name: user?.first_name || "",
    last_name: user?.last_name || "",
    age: user?.age || "",
    sex: user?.sex || "",
    travel_frequency: user?.travel_frequency || "",
    travel_reason: user?.travel_reason || "",
    travel_distance: user?.travel_distance || "",
    preferred_transport: user?.preferred_transport || "",
    reduce_emissions: user?.reduce_emissions || "",
  })
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setMessage(null)

    try {
      const response = await api.put("/users/me", {
        ...formData,
        age: formData.age ? Number.parseInt(formData.age as string) : null,
      })
      updateUser(response.data)
      setMessage({ type: "success", text: "Profile updated successfully!" })
    } catch (error) {
      setMessage({ type: "error", text: "Failed to update profile. Please try again." })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-4xl font-serif font-bold text-olive mb-2">Profile Settings</h2>
        <p className="text-olive-dark">Manage your account and preferences</p>
      </div>

      {/* Account Info Card */}
      <div className="bg-white rounded-2xl border border-olive/10 p-6 mb-6">
        <h3 className="text-xl font-serif font-bold text-olive mb-6">Account Information</h3>
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-4 bg-cream/50 rounded-lg">
            <Mail className="w-5 h-5 text-olive" />
            <div>
              <p className="text-sm text-olive-dark">Email</p>
              <p className="font-medium text-olive">{user?.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-cream/50 rounded-lg">
            <User className="w-5 h-5 text-olive" />
            <div>
              <p className="text-sm text-olive-dark">Username</p>
              <p className="font-medium text-olive">{user?.username}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-cream/50 rounded-lg">
            <Calendar className="w-5 h-5 text-olive" />
            <div>
              <p className="text-sm text-olive-dark">Member Since</p>
              <p className="font-medium text-olive">
                {user?.created_at ? new Date(user.created_at).toLocaleDateString() : "N/A"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-olive/10 p-6">
        <h3 className="text-xl font-serif font-bold text-olive mb-6">Personal Information</h3>

        {message && (
          <div
            className={`mb-6 p-4 rounded-lg flex items-start gap-3 ${
              message.type === "success" ? "bg-green-50 border border-green-200" : "bg-red-50 border border-red-200"
            }`}
          >
            {message.type === "success" ? (
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            )}
            <p className={`text-sm ${message.type === "success" ? "text-green-800" : "text-red-800"}`}>
              {message.text}
            </p>
          </div>
        )}

        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="first_name" className="block text-sm font-medium text-olive mb-2">
                First Name
              </label>
              <input
                id="first_name"
                type="text"
                value={formData.first_name}
                onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                className="w-full px-4 py-3 border border-olive/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-olive/20 focus:border-olive transition-colors"
                placeholder="John"
              />
            </div>
            <div>
              <label htmlFor="last_name" className="block text-sm font-medium text-olive mb-2">
                Last Name
              </label>
              <input
                id="last_name"
                type="text"
                value={formData.last_name}
                onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                className="w-full px-4 py-3 border border-olive/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-olive/20 focus:border-olive transition-colors"
                placeholder="Doe"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="age" className="block text-sm font-medium text-olive mb-2">
                Age
              </label>
              <input
                id="age"
                type="number"
                min="13"
                max="120"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                className="w-full px-4 py-3 border border-olive/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-olive/20 focus:border-olive transition-colors"
                placeholder="25"
              />
            </div>
            <div>
              <label htmlFor="sex" className="block text-sm font-medium text-olive mb-2">
                Gender
              </label>
              <select
                id="sex"
                value={formData.sex}
                onChange={(e) => setFormData({ ...formData, sex: e.target.value })}
                className="w-full px-4 py-3 border border-olive/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-olive/20 focus:border-olive transition-colors"
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="non-binary">Non-binary</option>
                <option value="prefer-not-to-say">Prefer not to say</option>
              </select>
            </div>
          </div>

          <hr className="border-olive/10" />

          <h4 className="text-lg font-serif font-bold text-olive">Travel Preferences</h4>

          <div>
            <label htmlFor="travel_frequency" className="block text-sm font-medium text-olive mb-2">
              Travel Frequency
            </label>
            <select
              id="travel_frequency"
              value={formData.travel_frequency}
              onChange={(e) => setFormData({ ...formData, travel_frequency: e.target.value })}
              className="w-full px-4 py-3 border border-olive/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-olive/20 focus:border-olive transition-colors"
            >
              <option value="">Select frequency</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
              <option value="occasionally">Occasionally</option>
            </select>
          </div>

          <div>
            <label htmlFor="travel_reason" className="block text-sm font-medium text-olive mb-2">
              Main Travel Reason
            </label>
            <select
              id="travel_reason"
              value={formData.travel_reason}
              onChange={(e) => setFormData({ ...formData, travel_reason: e.target.value })}
              className="w-full px-4 py-3 border border-olive/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-olive/20 focus:border-olive transition-colors"
            >
              <option value="">Select reason</option>
              <option value="commute">Commute to work/school</option>
              <option value="business">Business travel</option>
              <option value="leisure">Leisure/Tourism</option>
              <option value="errands">Errands/Shopping</option>
              <option value="mixed">Mixed purposes</option>
            </select>
          </div>

          <div>
            <label htmlFor="travel_distance" className="block text-sm font-medium text-olive mb-2">
              Average Trip Distance
            </label>
            <select
              id="travel_distance"
              value={formData.travel_distance}
              onChange={(e) => setFormData({ ...formData, travel_distance: e.target.value })}
              className="w-full px-4 py-3 border border-olive/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-olive/20 focus:border-olive transition-colors"
            >
              <option value="">Select distance</option>
              <option value="short">Short (0-5 km)</option>
              <option value="medium">Medium (5-20 km)</option>
              <option value="long">Long (20-50 km)</option>
              <option value="very-long">Very long (50+ km)</option>
            </select>
          </div>

          <div>
            <label htmlFor="preferred_transport" className="block text-sm font-medium text-olive mb-2">
              Preferred Transport Mode
            </label>
            <select
              id="preferred_transport"
              value={formData.preferred_transport}
              onChange={(e) => setFormData({ ...formData, preferred_transport: e.target.value })}
              className="w-full px-4 py-3 border border-olive/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-olive/20 focus:border-olive transition-colors"
            >
              <option value="">Select transport</option>
              <option value="car">Car</option>
              <option value="motorcycle">Motorcycle</option>
              <option value="bus">Bus</option>
              <option value="train">Train</option>
              <option value="bicycle">Bicycle</option>
              <option value="walking">Walking</option>
              <option value="jeepney">Jeepney</option>
              <option value="tricycle">Tricycle</option>
            </select>
          </div>

          <div>
            <label htmlFor="reduce_emissions" className="block text-sm font-medium text-olive mb-2">
              Commitment to Reducing Emissions
            </label>
            <select
              id="reduce_emissions"
              value={formData.reduce_emissions}
              onChange={(e) => setFormData({ ...formData, reduce_emissions: e.target.value })}
              className="w-full px-4 py-3 border border-olive/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-olive/20 focus:border-olive transition-colors"
            >
              <option value="">Select commitment level</option>
              <option value="very-committed">Very committed - I want to minimize my impact</option>
              <option value="committed">Committed - I'll make changes when possible</option>
              <option value="interested">Interested - I want to learn more</option>
              <option value="curious">Curious - Just exploring options</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full py-3 bg-terracotta text-cream rounded-lg hover:bg-terracotta-dark transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
          >
            <Save className="w-5 h-5" />
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  )
}
