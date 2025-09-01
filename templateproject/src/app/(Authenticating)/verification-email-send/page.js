"use client"; // This page requires state for the resend timer and interaction.

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { MailCheck, LoaderCircle, Clock, ArrowLeft } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

/**
 * A page displayed after user registration, instructing them to verify their
 * email address by clicking a link sent to their inbox.
 */
function EmailVerificationPage() {
    // Hooks to read data from the URL
    const searchParams = useSearchParams();
    const email = searchParams.get('email');
    const { login, isLoading } = useAuth();

    // State for the resend functionality
    const [isResending, setIsResending] = useState(false);
    const [resendStatus, setResendStatus] = useState(''); // 'success' or 'error'
    const [resendMessage, setResendMessage] = useState('');
    const [resendTimer, setResendTimer] = useState(60);

    // Effect to manage the countdown timer
    useEffect(() => {
        if (resendTimer > 0) {
            const timerId = setInterval(() => {
                setResendTimer((prev) => prev - 1);
            }, 1000);
            return () => clearInterval(timerId);
        }
    }, [resendTimer]);

    /**
     * Handles the logic for resending the verification email link.
     */
    const handleResendLink = async () => {
        if (resendTimer > 0 && !isResending) return; // Prevent clicking while timer is active

        setIsResending(true);
        setResendMessage('');

        // --- API Call Simulation ---
        console.log("Requesting new verification link for:", email);
        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay
        
        // On success:
        setResendStatus('success');
        setResendMessage('A new verification link has been sent successfully.');
        // --- End Simulation ---

        setIsResending(false);
        setResendTimer(60); // Restart the countdown

        // Clear the status message after a few seconds
        setTimeout(() => setResendMessage(''), 5000);
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center gap-4 px-4">
           <div className="mt-8">
                <Link href="/login" className="font-medium text-blue-600 hover:text-blue-500 inline-flex items-center">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Login
                </Link>
            </div>
            <div className="w-full max-w-lg p-8 space-y-6 bg-white rounded-xl shadow-lg">
                
                <MailCheck className="w-20 h-20 mx-auto text-green-500" />

                <h1 className="text-3xl font-bold text-gray-900">Confirm Your Email</h1>

                <p className="text-gray-600 text-lg">
                    We've sent a verification link to your email address:
                    <br />
                    <strong className="text-gray-800">{email || 'your inbox'}</strong>
                </p>

                <p className="text-gray-500">
                    Please click the link in that email to complete your signup. If you don't see it, be sure to check your spam folder.
                </p>

                <div className="pt-4 text-sm">
                    {resendMessage && (
                        <div className={`p-3 rounded-md mb-4 text-center ${resendStatus === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                            {resendMessage}
                        </div>
                    )}
                    
                    {resendTimer > 0 ? (
                        <p className="text-gray-500 flex items-center justify-center">
                            <Clock className="w-4 h-4 mr-2" />
                            You can request a new link in <span className="font-semibold mx-1">{resendTimer}</span> seconds.
                        </p>
                    ) : (
                        <button
                            onClick={handleResendLink}
                            disabled={isResending}
                            className="font-semibold text-blue-600 hover:underline disabled:text-gray-500 disabled:cursor-wait inline-flex items-center"
                        >
                            {isResending ? (
                                <>
                                    <LoaderCircle className="animate-spin w-4 h-4 mr-2" />
                                    Sending new link...
                                </>
                            ) : (
                                "Didn't get an email? Resend verification link"
                            )}
                        </button>
                    )}
                </div>

            </div>
            
           
        </div>
    );
}

export default EmailVerificationPage;