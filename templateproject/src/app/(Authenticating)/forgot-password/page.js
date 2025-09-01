"use client"; 
import React, { useState } from 'react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/InputField';
import HoverLink from '@/components/ui/HoverLink';
import { Mail, ArrowLeft } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const { forgotPassword, isLoading } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email) return;
        const response=await forgotPassword({ email });
        if(response?.status) setSubmitted(true);
    };

    const handleResend = () => {
        console.log('Resend requested for:', email);
        setSubmitted(false);
    };

    return (
        <>

            {submitted ? (
                // Step 2: Confirmation View
                <div className="text-center">
                    <Mail className="w-16 h-16 mx-auto text-green-500 mb-6" />
                    <h1 className="text-2xl font-bold text-gray-800">Check Your Email</h1>
                    <p className="mt-4 text-gray-600">
                        We have sent password reset instructions to <span className="font-semibold text-gray-800">{email}</span>. Please check your inbox and follow the link to reset your password.
                    </p>
                    <p className="mt-4 text-sm text-gray-500">
                        Didn't receive the email? Check your spam folder or{' '}
                        <button
                            onClick={handleResend}
                            className="font-medium text-primary hover:underline focus:outline-none"
                        >
                            resend the email
                        </button>
                        .
                    </p>

                    <div className="mt-8">
                        <Button onClick="/login">
                            Back to Login
                        </Button>
                    </div>
                </div>

            ) : (

                // Step 1: Initial Form View
                <div>
                    <div className="text-center">
                        <h1 className="text-3xl font-bold text-gray-800">Forgot Password?</h1>
                        <p className="mt-2 text-gray-500">
                            No worries, we'll send you reset instructions.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                        <Input
                            type="email"
                            placeholder="Enter your email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            icon={Mail}
                        />

                        <div>
                            <Button
                                type="submit"
                                disabled={!email}
                                isloading={isLoading}
                                loadingText="Sending"
                            >
                                Send Reset Link
                            </Button>
                        </div>
                    </form>

                    <div className="text-center mt-6">
                        <HoverLink href="/login" className="inline-flex items-center">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Back to Login
                        </HoverLink>
                    </div>
                </div>
            )}
        </>
    );
}

export default ForgotPasswordPage;