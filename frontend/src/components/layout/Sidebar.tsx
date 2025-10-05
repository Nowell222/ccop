import { NavLink } from "react-router-dom"
import { Leaf, LayoutDashboard, MapPin, BarChart3, Calendar, User } from "lucide-react"

const navItems = [
  { to: "/app/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/app/track", icon: MapPin, label: "Track Trip" },
  { to: "/app/analytics", icon: BarChart3, label: "Analytics" },
  { to: "/app/scheduled", icon: Calendar, label: "Scheduled" },
  { to: "/app/profile", icon: User, label: "Profile" },
]

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r border-olive/10 flex flex-col">
      <div className="p-6 border-b border-olive/10">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-olive flex items-center justify-center">
            <Leaf className="w-6 h-6 text-cream" />
          </div>
          <span className="text-xl font-serif font-bold text-olive">Carbon Copy</span>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive ? "bg-olive text-cream" : "text-olive-dark hover:bg-olive/10"
                  }`
                }
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
