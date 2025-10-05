"use client"

import { useState } from "react"
import { Bell, CheckCircle, AlertCircle, Info, X } from "lucide-react"

interface Notification {
  id: string
  type: "success" | "warning" | "info"
  title: string
  message: string
  timestamp: string
  read: boolean
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "info",
      title: "S.A.G.E. Review Complete",
      message: "S.A.G.E. just finished reviewing your carbon footprint.",
      timestamp: "Just now",
      read: false,
    },
    {
      id: "2",
      type: "success",
      title: "Trip Logged",
      message: "You logged a May 2 travel to Balai Ising for a birthday celebration.",
      timestamp: "3hrs ago",
      read: false,
    },
    {
      id: "3",
      type: "warning",
      title: "Maintenance Notice",
      message: "We regret to inform you that the smartwatch feature is currently under maintenance.",
      timestamp: "April 12",
      read: true,
    },
  ])

  const getIcon = (type: string) => {
    switch (type) {
      case "success":
        return <CheckCircle className="w-6 h-6 text-green-600" />
      case "warning":
        return <AlertCircle className="w-6 h-6 text-amber-600" />
      default:
        return <Info className="w-6 h-6 text-blue-600" />
    }
  }

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif)))
  }

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id))
  }

  return (
    <div className="min-h-screen bg-cream pb-20">
      {/* Header */}
      <div className="bg-olive text-cream p-6 shadow-md">
        <div className="flex items-center gap-3">
          <Bell className="w-6 h-6" />
          <h1 className="text-2xl font-serif font-bold">Notifications</h1>
        </div>
      </div>

      {/* Notifications List */}
      <div className="p-4 space-y-3">
        <h2 className="text-sm font-semibold text-olive mb-3">New</h2>

        {notifications
          .filter((n) => !n.read)
          .map((notification) => (
            <div key={notification.id} className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-olive">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-1">{getIcon(notification.type)}</div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 mb-1">{notification.title}</h3>
                  <p className="text-sm text-gray-600 mb-2">{notification.message}</p>
                  <p className="text-xs text-gray-400">{notification.timestamp}</p>
                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => markAsRead(notification.id)}
                      className="text-xs font-medium text-olive hover:text-olive/80"
                    >
                      View Now
                    </button>
                    <button
                      onClick={() => markAsRead(notification.id)}
                      className="text-xs font-medium text-gray-500 hover:text-gray-700"
                    >
                      Maybe Later
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => deleteNotification(notification.id)}
                  className="flex-shrink-0 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}

        {notifications.filter((n) => n.read).length > 0 && (
          <>
            <h2 className="text-sm font-semibold text-olive mt-6 mb-3">Previous</h2>
            {notifications
              .filter((n) => n.read)
              .map((notification) => (
                <div key={notification.id} className="bg-gray-50 rounded-xl p-4 shadow-sm opacity-60">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-1">{getIcon(notification.type)}</div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 mb-1">{notification.title}</h3>
                      <p className="text-sm text-gray-600 mb-2">{notification.message}</p>
                      <p className="text-xs text-gray-400">{notification.timestamp}</p>
                    </div>
                    <button
                      onClick={() => deleteNotification(notification.id)}
                      className="flex-shrink-0 text-gray-400 hover:text-gray-600"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
          </>
        )}
      </div>
    </div>
  )
}
