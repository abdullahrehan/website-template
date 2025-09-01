"use client"
import MainHeader from '@/components/ui/MainHeader'
import Sidebar from "@/components/ui/Sidebar"
import React, { useState } from 'react'
import LogoutPopup from '@/components/popups/logout'
import {useAuth} from '@/context/AuthContext'
function layout({ children }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)
    const [isLogoutOpen, setisLogoutOpen] = useState(false)
    const {logout}=useAuth()
    return (
        <div className='flex flex-col h-[100dvh] overflow-hidden'>
            <MainHeader showLogout={() => setisLogoutOpen(true)} toggleSidebar={setIsSidebarOpen} />
            <Sidebar showLogout={() => setisLogoutOpen(true)} isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
            <div className='flex flex-1 h-full justify-center items-center font-bold text-4xl overflowX-hidden overflowY-auto bg-gray-200 '>
                {children}
            </div>
            <LogoutPopup isOpen={isLogoutOpen} onClose={() => setisLogoutOpen(false)} onConfirm={logout} />
        </div>
    )
}

export default layout