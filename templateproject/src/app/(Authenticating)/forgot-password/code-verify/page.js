"use client";

import React, { useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { ShieldCheck, ShieldAlert, Clock, LoaderCircle, CheckCircle } from 'lucide-react';

// Import your custom, theme-aware components
import Button from '@/components/ui/Button';

function VerifyResetPage() {
    // Read the user identifier (email) from the URL query string
    const searchParams = useSearchParams();
    const email = searchParams.get('email');

    // State management
    const [otp, setOtp] = useState(new Array(6).fill(""));
    const [error, setError] = useState('');
    const [isVerifying, setIsVerifying] = useState(false);
    const [isResending, setIsResending] = useState(false);
    const [resendStatus, setResendStatus] = useState('');
    const [resendTimer, setResendTimer] = useState(60);

    const inputRefs = useRef([]);

    // Effect to handle the resend countdown timer
    useEffect(() => {
        if (resendTimer > 0) {
            const timerId = setInterval(() => setResendTimer((prev) => prev - 1), 1000);
            return () => clearInterval(timerId);
        }
    }, [resendTimer]);

    const handleChange = (element, index) => {
        if (isNaN(element.value)) return false;
        const newOtp = [...otp];
        newOtp[index] = element.value;
        setOtp(newOtp);
        if (element.value && element.nextSibling) element.nextSibling.focus();
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && !otp[index] && index > 0 && inputRefs.current[index - 1]) {
            inputRefs.current[index - 1].focus();
        }
    };

    const handleResendCode = async () => {
        setIsResending(true);
        setResendStatus('');
        setError('');
        
        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API call
        
        setIsResending(false);
        setResendTimer(60);
        setResendStatus("A new code has been sent successfully.");
        setTimeout(() => setResendStatus(''), 4000);
    };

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

        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API call

        if (enteredOtp === "123456") { // Dummy OTP for demo
            console.log("Verification successful!");
            // In a real app, you'd redirect with the verified token
            // router.push(`/reset-password?token=${verifiedToken}`);
            alert("Success! You can now create a new password.");
        } else {
            setError("The code you entered is incorrect. Please try again.");
        }
        setIsVerifying(false);
    };

    return (
        <>
            <ShieldCheck className="w-16 h-16 mx-auto text-primary" />
            <h1 className="text-3xl font-bold text-foreground">Verify Your Account</h1>
            <p className="text-muted-foreground">
                Enter the 6-digit code sent to <br />
                <span className="font-semibold text-foreground">{email || 'your email address'}</span>.
            </p>

            <form onSubmit={handleSubmit}>
                {/* OTP Input fields styled with theme colors */}
                <div className="flex justify-center space-x-2 my-8">
                    {otp.map((data, index) => (
                        <input
                            key={index}
                            type="text"
                            maxLength="1"
                            value={data}
                            ref={(el) => (inputRefs.current[index] = el)}
                            onChange={(e) => handleChange(e.target, index)}
                            onFocus={(e) => e.target.select()}
                            onKeyDown={(e) => handleKeyDown(e, index)}
                            disabled={isVerifying}
                            className="w-12 h-14 text-center text-2xl font-semibold bg-background border border-border rounded-md shadow-sm focus:ring-2 focus:outline-none focus:ring-ring transition"
                        />
                    ))}
                </div>

                {error && (
                    <div className="flex items-center justify-center p-3 my-4 text-sm text-destructive bg-destructive/10 rounded-lg">
                        <ShieldAlert className="w-5 h-5 mr-2 flex-shrink-0" />
                        <span>{error}</span>
                    </div>
                )}

                <Button
                    type="submit"
                    disabled={otp.join("").length !== 6}
                    isloading={isVerifying}
                    loadingText="Verifying..."
                >
                    Verify & Proceed
                </Button>
            </form>

            <div className="text-sm mt-6 h-10 flex flex-col items-center justify-center">
                {resendStatus && (
                    <div className="flex items-center text-green-500">
                        <CheckCircle className="w-5 h-5 mr-2" />
                        <span>{resendStatus}</span>
                    </div>
                )}

                {resendTimer > 0 ? (
                    <p className="flex items-center justify-center text-muted-foreground">
                        <Clock className="w-4 h-4 mr-2" />
                        You can resend the code in <span className="font-semibold mx-1">{resendTimer}s</span>
                    </p>
                ) : (
                    <button
                        onClick={handleResendCode}
                        disabled={isResending}
                        className="font-semibold text-primary hover:underline disabled:text-muted-foreground disabled:cursor-wait inline-flex items-center focus:outline-none"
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
        </>
    );
}

export default VerifyResetPage;