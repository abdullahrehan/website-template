"use client"
import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const InputField = ({ type = 'text', placeholder, value, onChange, required, icon: Icon, className = '', ...props }) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === 'password';

    const handleTogglePassword = () => {
        setShowPassword(prev => !prev);
    };

    // Base classes for the input field, now using theme colors.
    const inputClasses = `
        w-full py-2 text-foreground bg-input-auth border border-border rounded-md 
        focus:outline-none focus:ring-2 focus:ring-ring focus:border-ring 
        transition-colors
        ${Icon ? 'pl-10' : 'pl-4'} 
        ${isPassword ? 'pr-10' : 'pr-4'}
        ${className}
    `.trim();

    return (
        <div className="relative">
            {Icon && <Icon className="absolute w-5 h-5 text-muted-foreground top-1/2 -translate-y-1/2 left-3" />}
            
            <input
                type={isPassword && showPassword ? 'text' : type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                required={required}
                className={inputClasses}
                {...props} // Pass down any other props like id, name, etc.
            />
            
            {isPassword && (
                <button
                    type="button"
                    onClick={handleTogglePassword}
                    className="absolute text-muted-foreground top-1/2 -translate-y-1/2 right-3 p-1 rounded-full focus:outline-none focus:ring-2 focus:ring-ring"
                    aria-label="Toggle password visibility"
                >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
            )}
        </div>
    );
};

export default InputField;