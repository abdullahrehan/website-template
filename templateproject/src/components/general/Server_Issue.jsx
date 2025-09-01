"use client";
import React from 'react';
import { Server } from 'lucide-react';
import Button from '@/components/ui/Button';
import HoverLink from '@/components/ui/HoverLink';

function ServerNotResponding() {
    const handleRetry = () => {
        // Logic to retry server connection (e.g., reload page or ping server)
        console.log('Retrying server connection...');
        window.location.reload();
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
            {/* Icon */}
            <div className="my-6">
                <Server className="w-16 h-16 text-gray-400" />
            </div>

            {/* Header */}
            <div className="text-center">
                <h1 className="text-3xl font-bold font-macondo text-gray-800">Server Not Responding</h1>
                <p className="mt-2 text-gray-600">We're having trouble connecting to the server. Please try again later.</p>
            </div>


            {/* Retry Button */}
            <div className="mt-4 w-xs">
                <Button onClick={handleRetry} isloading={false} loadingText="Retrying...">
                    Try Again
                </Button>
            </div>

            {/* Support Link */}
            <p className="mt-6 text-sm text-gray-500">
                Need assistance?{' '}
                <HoverLink href="/help-center">
                    Contact Support
                </HoverLink>
            </p>
        </div>
    );
}

export default ServerNotResponding;