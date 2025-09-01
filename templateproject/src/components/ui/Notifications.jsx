"use client"
import { useState } from "react"
import { Search, Bell, ShoppingCart, Mail, AlertCircle, Check, Trash2, ArrowLeft } from "lucide-react"

function NotificationsView({ onBack }) {
  const [activeFilter, setActiveFilter] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "order",
      title: "Order Confirmed",
      message: "Your order #12345 has been confirmed and is being processed",
      time: "2 min ago",
      unread: true,
    },
    {
      id: 2,
      type: "message",
      title: "New Message from Support",
      message: "You have a new message regarding your recent inquiry",
      time: "1 hour ago",
      unread: true,
    },
    {
      id: 3,
      type: "alert",
      title: "Payment Failed",
      message: "Your payment for order #12344 failed. Please update your payment method",
      time: "3 hours ago",
      unread: false,
    },
    {
      id: 4,
      type: "order",
      title: "Order Shipped",
      message: "Your order #12343 has been shipped and is on its way",
      time: "1 day ago",
      unread: false,
    },
    {
      id: 5,
      type: "message",
      title: "Welcome Message",
      message: "Thank you for joining us. Here's everything you need to get started",
      time: "2 days ago",
      unread: false,
    },
  ])

  const filters = [
    { id: "all", label: "All" },
    { id: "unread", label: "Unread" },
  ]

  const filteredNotifications = notifications.filter((notification) => {
    const matchesFilter = activeFilter === "all" || (activeFilter === "unread" && notification.unread)
    const matchesSearch =
      notification.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      notification.message.toLowerCase().includes(searchQuery.toLowerCase())

    return matchesFilter && matchesSearch
  })

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((notification) => (notification.id === id ? { ...notification, unread: false } : notification)),
    )
  }

  const deleteNotification = (id) => {
    setNotifications((prev) => prev.filter((notification) => notification.id !== id))
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((notification) => ({ ...notification, unread: false })))
  }

  const getIcon = (type) => {
    switch (type) {
      case "order":
        return ShoppingCart
      case "message":
        return Mail
      case "alert":
        return AlertCircle
      default:
        return Bell
    }
  }

  return (
    <div className="h-full w-[100vw] bg-white">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button onClick={onBack} className="p-2 text-gray-600 hover:text-black transition-colors">
                <ArrowLeft className="h-5 w-5" />
              </button>
              <h1 className="text-xl font-semibold text-black">Notifications</h1>
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-64 pl-10 pr-4 py-2 bg-gray-50 text-black rounded-lg border-0 focus:outline-none focus:bg-white focus:ring-1 focus:ring-gray-300"
                />
              </div>

              <button
                onClick={markAllAsRead}
                className="px-4 py-2 text-gray-600 hover:text-black transition-colors font-medium"
              >
                Mark All Read
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex space-x-1">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeFilter === filter.id ? "bg-black text-white" : "text-gray-600 hover:text-black hover:bg-gray-50"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <p className="text-gray-500 text-sm">{filteredNotifications.length} notifications</p>
        </div>

        <div className="space-y-1">
          {filteredNotifications.length === 0 ? (
            <div className="text-center py-16">
              <Bell className="h-8 w-8 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-black mb-2">No notifications</h3>
              <p className="text-gray-500">You're all caught up</p>
            </div>
          ) : (
            filteredNotifications.map((notification) => {
              const IconComponent = getIcon(notification.type)
              return (
                <div
                  key={notification.id}
                  className={`group p-6 border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                    notification.unread ? "bg-gray-50" : "bg-white"
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div className="p-2 rounded-full bg-gray-100 flex-shrink-0">
                      <IconComponent className="h-4 w-4 text-gray-600" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <h3 className={`font-medium ${notification.unread ? "text-black" : "text-gray-700"}`}>
                              {notification.title}
                            </h3>
                            {notification.unread && <div className="h-2 w-2 bg-black rounded-full"></div>}
                          </div>
                          <p className="text-gray-600 text-sm mb-2 leading-relaxed">{notification.message}</p>
                          <p className="text-gray-400 text-xs">{notification.time}</p>
                        </div>

                        <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          {notification.unread && (
                            <button
                              onClick={() => markAsRead(notification.id)}
                              className="p-2 text-gray-400 hover:text-black transition-colors"
                              title="Mark as read"
                            >
                              <Check className="h-4 w-4" />
                            </button>
                          )}
                          <button
                            onClick={() => deleteNotification(notification.id)}
                            className="p-2 text-gray-400 hover:text-black transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}

export default NotificationsView
