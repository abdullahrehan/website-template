"use client"
import { useState, useRef, useEffect } from "react"
import { ChevronDown, User, Settings, LogOut, Bell, Mail, ShoppingCart, AlertCircle, Menu } from "lucide-react"
import Dropdown from "@/components/ui/Dropdown"
import Link from "next/link"
import { useRouter } from "next/navigation"

function MainHeader({ showLogout, toggleSidebar }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("all")
  const dropdownRef = useRef(null)
  const [notifications] = useState(5) // Sample notification count

  const notificationItems = [
    {
      id: 1,
      type: "order",
      icon: ShoppingCart,
      title: "Order Confirmed",
      message: "Your order #12345 has been confirmed",
      time: "2 min ago",
      unread: true,
    },
    {
      id: 2,
      type: "message",
      icon: Mail,
      title: "New Message",
      message: "You have a new message from support",
      time: "1 hour ago",
      unread: true,
    },
    {
      id: 3,
      type: "alert",
      icon: AlertCircle,
      title: "Payment Failed",
      message: "Your payment for order #12344 failed",
      time: "3 hours ago",
      unread: false,
    },
    {
      id: 4,
      type: "order",
      icon: ShoppingCart,
      title: "Order Shipped",
      message: "Your order #12343 has been shipped",
      time: "1 day ago",
      unread: false,
    },
    {
      id: 5,
      type: "message",
      icon: Mail,
      title: "Welcome!",
      message: "Welcome to our platform",
      time: "2 days ago",
      unread: false,
    },
  ]

  const router = useRouter()

  const filteredNotifications =
    activeTab === "unread" ? notificationItems.filter((item) => item.unread) : notificationItems

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen)
  }



  return (
    <header className="flex justify-between items-center px-6 py-2 bg-white shadow-md border-b border-gray-200">
      {/* Left Side: App Name and Logo */}
      <div className="flex items-center space-x-2">
        <button onClick={() => toggleSidebar(prev => !prev)} className="p-2 cursor-pointer rounded-lg hover:bg-gray-100 transition-colors">
          <Menu className="h-5 w-5 text-gray-600" />
        </button>
        <button onClick={() => router.push('/main')} className="flex items-center cursor-pointer space-x-2">
          <img src="/assets/images/logo.png" alt="App Logo" className="h-8 w-auto" />
          <h1 className="text-xl font-bold text-gray-800">Shopping Website</h1>
        </button>
      </div>

      {/* Right Side: Notifications and User Dropdown */}
      <div className="flex items-center space-x-4">
        <Dropdown
          trigger={
            <div className="relative p-2 rounded-lg hover:bg-gray-50 transition-colors">
              <Bell className="h-5 w-5 text-gray-600" />
              {notifications > 0 && (
                <span className="absolute -top-1 -right-1 inline-flex items-center justify-center h-5 w-5 text-xs font-medium text-white bg-black rounded-full">
                  {notifications > 9 ? "9+" : notifications}
                </span>
              )}
            </div>
          }
          className="w-80"
        >
          <div className="px-4 py-3 border-b border-gray-100">
            <div className="flex items-center space-x-2 mb-3">
              <Bell className="h-4 w-4 text-gray-400" />
              <h3 className="text-sm font-semibold text-gray-900">Notifications</h3>
            </div>
            <div className="flex space-x-1">
              <button
                onClick={() => setActiveTab("all")}
                className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${activeTab === "all" ? "bg-black text-white" : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                  }`}
              >
                All
              </button>
              <button
                onClick={() => setActiveTab("unread")}
                className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${activeTab === "unread" ? "bg-black text-white" : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                  }`}
              >
                Unread
              </button>
            </div>
          </div>
          <div className="max-h-96 overflow-y-auto">
            {filteredNotifications.length === 0 ? (
              <div className="px-4 py-8 text-center text-gray-500 text-sm">
                No {activeTab === "unread" ? "unread " : ""}notifications
              </div>
            ) : (
              filteredNotifications.map((notification) => {
                const IconComponent = notification.icon
                return (
                  <div
                    key={notification.id}
                    className={`px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-50 last:border-b-0 transition-colors ${notification.unread ? "bg-gray-50" : ""
                      }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="p-1.5 rounded-full bg-gray-100">
                        <IconComponent className="h-3.5 w-3.5 text-gray-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-gray-900 truncate">{notification.title}</p>
                          {notification.unread && (
                            <div className="h-1.5 w-1.5 bg-black rounded-full ml-2 flex-shrink-0"></div>
                          )}
                        </div>
                        <p className="text-xs text-gray-600 truncate mt-0.5">{notification.message}</p>
                        <p className="text-xs text-gray-400 mt-1">{notification.time}</p>
                      </div>
                    </div>
                  </div>
                )
              })
            )}
          </div>
          <div className="px-4 py-3 border-t border-gray-100">
            <Link
              href={"/main/notifications"}
              className="text-sm cursor-pointer text-gray-900 hover:text-black font-medium transition-colors"
            >
              View all notifications
            </Link>
          </div>
        </Dropdown>

        <div className="relative" ref={dropdownRef}>
          <button
            onClick={toggleDropdown}
            className="flex items-center cursor-pointer space-x-2 p-2 rounded-lg hover:bg-gray-50 transition-colors focus:outline-none  min-w-[80px] flex-shrink-0"
            aria-expanded={isDropdownOpen}
            aria-haspopup="true"
          >
            <img
              src={"/assets/images/profile.jpg" || "/placeholder.svg"}
              alt="User Avatar"
              className="h-10 w-10 rounded-full object-cover border-2 border-gray-200 flex-shrink-0"
            />
            <ChevronDown
              className={`h-4 w-4 text-gray-600 transition-transform duration-200 flex-shrink-0 ${isDropdownOpen ? "rotate-180" : ""}`}
            />
          </button>

          {isDropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-56 bg-white shadow-lg rounded-lg border border-gray-200 py-2 z-50">
              <div className="px-4 py-3 border-b border-gray-100">
                <p className="text-sm font-medium text-gray-900">John Doe</p>
                <p className="text-sm text-gray-500">john.doe@example.com</p>
              </div>

              <div className="p-1">
                <Link
                  href="/main/profile"
                  onClick={() => setIsDropdownOpen(false)}
                  className="flex items-center rounded-md px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                >
                  <User className="h-4 w-4 mr-3 text-gray-400" />
                  Profile
                </Link>
                <Link
                  href="/main/plans"
                  onClick={() => setIsDropdownOpen(false)}
                  className="flex items-center rounded-md px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                >
                  <Settings className="h-4 w-4 mr-3 text-gray-400" />
                  Plans
                </Link>
              </div>

              <div className="border-t border-gray-100 p-1">
                <button
                  onClick={() => {showLogout();setIsDropdownOpen(false)}}
                  className="flex items-center w-full cursor-pointer rounded-md px-4 py-2 text-sm text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors"
                >
                  <LogOut className="h-4 w-4 mr-3 text-red-400" />
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default MainHeader
