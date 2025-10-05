"use client"

import { LogOut } from "lucide-react"
import { useAuthStore } from "../../store/authStore"
import { useNavigate } from "react-router-dom"

export default function Header() {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  return (
    <header className="bg-white border-b border-olive/10 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-serif font-bold text-olive">
            Welcome back, {user?.first_name || user?.username}
          </h1>
          <p className="text-sm text-olive-dark">Track your carbon footprint today</p>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 text-olive-dark hover:text-olive transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </header>
  )
}
