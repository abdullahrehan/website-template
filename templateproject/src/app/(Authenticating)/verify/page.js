"use client"; // This page is highly interactive and requires browser-side state.

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ShieldCheck, ShieldAlert, Clock, LoaderCircle, CheckCircle } from 'lucide-react';

/**
 * A page for users to enter a 6-digit verification code sent to their email
 * to proceed with resetting their password.
 */
function VerifyResetPage() {
    // Read the user identifier (email) from the URL query string
    const searchParams = useSearchParams();
    const email = searchParams.get('email');

    // State management
    const [otp, setOtp] = useState(new Array(6).fill(""));
    const [error, setError] = useState('');
    const [isVerifying, setIsVerifying] = useState(false);
    
    // --- NEW STATE FOR PROFESSIONAL RESEND FLOW ---
    const [isResending, setIsResending] = useState(false);
    const [resendStatus, setResendStatus] = useState(''); // To show a temporary success message
    const [resendTimer, setResendTimer] = useState(60);

    // Refs for direct DOM access to input fields
    const inputRefs = useRef([]);

    // Effect to handle the resend countdown timer
    useEffect(() => {
        if (resendTimer > 0) {
            const timerId = setInterval(() => {
                setResendTimer((prevTimer) => prevTimer - 1);
            }, 1000);
            return () => clearInterval(timerId); // Cleanup interval
        }
    }, [resendTimer]);

    // Handles changes to the OTP input fields
    const handleChange = (element, index) => {
        if (isNaN(element.value)) return false;

        const newOtp = [...otp];
        newOtp[index] = element.value;
        setOtp(newOtp);

        if (element.value && element.nextSibling) {
            element.nextSibling.focus();
        }
    };
    
    // Handles the 'Backspace' key to move focus backward
    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && !otp[index] && index > 0 && inputRefs.current[index - 1]) {
            inputRefs.current[index - 1].focus();
        }
    };

    /**
     * --- REFACTORED: Handles resending the verification code professionally ---
     */
    const handleResendCode = async () => {
        setIsResending(true);
        setResendStatus('');
        setError('');

        // --- API Call Simulation for Resending ---
        console.log("Resending verification code to:", email);
        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay
        // --- End Simulation ---
        
        setIsResending(false);
        setResendTimer(60); // Restart the countdown
        setResendStatus("A new code has been sent successfully."); // Set success message

        // Clear the success message after a few seconds
        setTimeout(() => setResendStatus(''), 4000);
    };

    /**
     * Handles the form submission to verify the entered OTP code.
     */
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsVerifying(true);
        setError('');

        const enteredOtp = otp.join("");
        if (enteredOtp.length !== 6) {
            setError("Please enter the complete 6-digit code.");
            setIsVerifying(false);
            return;
        }

        await new Promise(resolve => setTimeout(resolve, 1000));
        
        if (enteredOtp === "123456") {
            console.log("Verification successful!");
            alert("Success! You can now create a new password.");
        } else {
            setError("The code you entered is incorrect. Please try again.");
        }
        
        setIsVerifying(false);
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-lg text-center">
                <ShieldCheck className="w-16 h-16 mx-auto text-blue-600" />
                <h1 className="text-3xl font-bold text-gray-800">Verify Your Account</h1>
                <p className="text-gray-600">
                    Enter the 6-digit code sent to <br/>
                    <span className="font-semibold text-gray-800">{email || 'your email address'}</span>.
                </p>

                <form onSubmit={handleSubmit}>
                    <div className="flex justify-center space-x-2 my-8">
                        {otp.map((data, index) => (
                            <input
                                name={`otp-${index}`}
                                key={index}
                                type="text"
                                maxLength="1"
                                value={data}
                                ref={(el) => (inputRefs.current[index] = el)}
                                onChange={(e) => handleChange(e.target, index)}
                                onFocus={(e) => e.target.select()}
                                onKeyDown={(e) => handleKeyDown(e, index)}
                                disabled={isVerifying}
                                className="w-12 h-14 text-center text-2xl font-semibold border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 transition"
                            />
                        ))}
                    </div>

                    {error && (
                        <div className="flex items-center justify-center p-3 my-4 text-sm text-red-800 bg-red-100 rounded-lg">
                            <ShieldAlert className="w-5 h-5 mr-2 flex-shrink-0" />
                            <span>{error}</span>
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={isVerifying || otp.join("").length !== 6}
                        className="w-full py-3 font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        {isVerifying ? "Verifying..." : "Verify & Proceed"}
                    </button>
                </form>

                {/* --- REFACTORED: Professional Resend UI --- */}
                <div className="text-sm text-gray-600 mt-6 h-10 flex flex-col items-center justify-center">
                    {resendStatus && (
                         <div className="flex items-center text-green-600">
                            <CheckCircle className="w-5 h-5 mr-2" />
                            <span>{resendStatus}</span>
                        </div>
                    )}
                    
                    {resendTimer > 0 ? (
                        <p className="flex items-center justify-center text-gray-500">
                            <Clock className="w-4 h-4 mr-2" />
                            You can resend the code in <span className="font-semibold mx-1">{resendTimer}s</span>
                        </p>
                    ) : (
                        <button 
                            onClick={handleResendCode} 
                            disabled={isResending}
                            className="font-semibold text-blue-600 hover:underline disabled:text-gray-500 disabled:cursor-wait inline-flex items-center"
                        >
                            {isResending ? (
                                <>
                                    <LoaderCircle className="animate-spin w-4 h-4 mr-2" />
                                    Sending code...
                                </>
                            ) : (
                                "Didn't receive a code? Resend it"
                            )}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

export default VerifyResetPage;