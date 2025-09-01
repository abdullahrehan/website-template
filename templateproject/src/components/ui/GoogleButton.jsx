import React from 'react'
import { FaGoogle } from 'react-icons/fa'

function GoogleButton() {
    return (
        <div className="flex flex-col space-y-2 sm:flex-row sm:space-y-0 sm:space-x-4">
            <button className="flex items-center cursor-pointer justify-center w-full py-2 border border-gray-300 rounded-md hover:bg-[#d9d8d8]">
                <FaGoogle className="w-5 h-5 mr-2 text-red-500" />
                <span className="font-semibold text-gray-700">Google</span>
            </button>
        </div>
    )
}

export default GoogleButton