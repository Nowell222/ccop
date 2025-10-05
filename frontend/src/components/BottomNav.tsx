import { Home, Calculator, Calendar, MessageCircle, User } from "lucide-react"
import { Link, useLocation } from "react-router-dom"

export default function BottomNav() {
  const location = useLocation()
  const hideNavPaths = ["/", "/login", "/register", "/onboarding"]

  if (hideNavPaths.includes(location.pathname)) {
    return null
  }

  const navItems = [
    { path: "/dashboard", icon: Home, label: "Home" },
    { path: "/calculator", icon: Calculator, label: "Calculator" },
    { path: "/scheduled", icon: Calendar, label: "Schedule" },
    { path: "/sage", icon: MessageCircle, label: "S.A.G.E." },
    { path: "/profile", icon: User, label: "Profile" },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${
                isActive ? "text-olive" : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <Icon className="w-6 h-6 mb-1" />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
