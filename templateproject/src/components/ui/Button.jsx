"use client"
import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React from 'react';

function Button({
    children,
    onClick,
    disabled = false,
    isloading = false,
    loadingText = 'Loading',
    variant = 'primary', // New: Controls the button's appearance
    className = '',      // New: Allows for custom class overrides
    ...props
}) {
    const router = useRouter();

    const handleClick = (event) => {
        if (disabled || isloading) {
            event.preventDefault();
            return;
        }

        if (typeof onClick === 'function') {
            onClick(event);
        } else if (typeof onClick === 'string' && onClick.startsWith('/')) {
            router.push(onClick);
        }
    };

    // --- Class Definition ---

    // Base classes applied to all variants
    const baseClasses ='w-full cursor-pointer inline-flex items-center justify-center rounded-md py-3 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed';

    // Variant-specific classes pulled from your tailwind.config.js theme
    const variantClasses = {
        primary: 'bg-primary text-primary-foreground hover:bg-primary-hover focus:ring-primary',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary-hover focus:ring-secondary',
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive-hover focus:ring-destructive',
        outline: 'border border-border bg-transparent text-foreground hover:bg-muted focus:ring-primary',
    };

    const disabledClasses = "disabled:bg-muted disabled:text-muted-foreground";

    const finalClasses = `${baseClasses} ${variantClasses[variant] || variantClasses.primary} ${disabledClasses} ${className}`.trim();

    return (
        <button
            className={finalClasses}
            onClick={handleClick}
            disabled={disabled || isloading}
            {...props}
        >
            {isloading ? (
                <>
                    <Loader2 className="animate-spin -ml-1 mr-3 h-5 w-5" />
                    <span>{loadingText}...</span>
                </>
            ) : (
                children
            )}
        </button>
    );
}

export default Button;