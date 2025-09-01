"use client"
import { X, Home, Package, ShoppingCart, BarChart3, LogOut } from "lucide-react"

function Sidebar({ showLogout, isOpen, onClose }) {
    const sidebarItems = [
        { icon: Home, label: "Dashboard", href: "/dashboard" },
        { icon: Package, label: "Products", href: "/products" },
        { icon: ShoppingCart, label: "Orders", href: "/orders" },
        { icon: BarChart3, label: "Analytics", href: "/analytics" },
    ]

    const userImage = "https://www.w3schools.com/howto/img_avatar.png"

    return (
        <>
            {/* Overlay */}
            {isOpen && (<div className="fixed inset-0  z-40 transition-opacity duration-300" onClick={onClose} />
            )}

            {/* Sidebar */}
            <div
                className={`fixed left-0 top-0 h-full w-64 bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${isOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                {/* Sidebar Header */}
                <div className="flex items-center justify-between p-4 py-5.5 border-b border-gray-200">
                    <div className="flex items-center space-x-2">
                        {/* <img src="/assets/images/profile.jpg" alt="App Logo" className="h-6 w-auto" /> */}
                        <h2 className="text-lg font-semibold text-gray-800">Menu</h2>
                    </div>
                    <button onClick={onClose} className="p-1 cursor-pointer rounded-lg hover:bg-gray-100 transition-colors">
                        <X className="h-5 w-5 text-gray-600" />
                    </button>
                </div>

                {/* Sidebar Navigation */}
                <nav className="flex-1 px-4 py-6">
                    <ul className="space-y-2">
                        {sidebarItems.map((item) => {
                            const IconComponent = item.icon
                            return (
                                <li key={item.label}>
                                    <a
                                        href={item.href}
                                        className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors"
                                        onClick={onClose}
                                    >
                                        <IconComponent className="h-5 w-5 text-gray-500" />
                                        <span className="text-sm font-medium">{item.label}</span>
                                    </a>
                                </li>
                            )
                        })}
                    </ul>
                </nav>

                {/* Sidebar Footer - User Info */}
                <div className="border-t border-gray-200 p-4 mt-auto">
                    <div className="flex flex-col gap-2 ">
                        <div className="flex items-center space-x-3 flex-1 min-w-0">
                            <img
                                src={'/assets/images/profile.jpg' || "/placeholder.svg"}
                                alt="User Avatar"
                                className="h-10 w-10 rounded-full object-cover border-2 border-gray-200"
                            />
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-gray-900 truncate">John Doe</p>
                                <p className="text-xs text-gray-500 truncate">john.doe@example.com</p>
                            </div>
                        </div>
                        <button
                            onClick={() => {
                               showLogout();
                                onClose()
                            }}
                            className="flex cursor-pointer items-center px-3 py-2 text-sm text-red-600 hover:bg-red-50 hover:text-red-700 rounded-lg transition-colors ml-2"
                        >
                            <LogOut className="h-4 w-4 mr-1" />
                            <span>Logout</span>
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Sidebar
