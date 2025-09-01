"use client"
import { useRouter } from 'next/navigation';
import React from 'react'

function LandingButton({children,onClick}) {
    const router = useRouter();
     const handleClick = (event) => {

        if (typeof onClick === 'function') {
            onClick(event);
            return;
        }

        if (typeof onClick === 'string' && onClick.startsWith('/')) {
            router.push(onClick);
        }
    };
    return (
        <button onClick={handleClick} className="bg-blue-500 cursor-pointer text-white font-bold py-3 px-8 rounded-full hover:bg-blue-600 transition duration-300 ease-in-out transform hover:scale-105">
            {children}
        </button>
    )
}

export default LandingButton