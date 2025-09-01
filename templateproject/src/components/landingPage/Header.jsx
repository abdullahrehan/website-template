import React from 'react'
import Button from '@/components/ui/LandingButton'
function Header() {
    return (
        <header className="sticky top-0 z-50 bg-white shadow-md">
            <div className="container mx-auto flex justify-between items-center p-4">
                <div className="text-xl font-bold">Logo</div>
                <nav className='flex items-center gap-2'>
                    <a href="#features" className="mx-2 hover:text-blue-500">Features</a>
                    <a href="#pricing" className="mx-2 hover:text-blue-500">Pricing</a>
                    <a href="#contact" className="mx-2 hover:text-blue-500">Contact</a>
                    <Button onClick={"/login"}>Login</Button>
                    <Button onClick={"/signup"}>Signup</Button>
                    
                </nav>
            </div>
        </header>
    )
}

export default Header