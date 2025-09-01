"use client";

import React, { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { CheckCircle, ShieldAlert, ShieldCheck, KeyRound, Lock, Loader } from 'lucide-react';

// Import your custom, theme-aware components
import Button from '@/components/ui/Button';
import Input from '@/components/ui/InputField';

import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';


function ResetPasswordPage() {
    // Hooks for navigation and URL parameters
    const router = useRouter();
    const searchParams = useSearchParams();
    const { verifyForgotToken, forgotNewPassword, verfiyForgotTokken , isLoading } = useAuth();

    // State management
    const [token, setToken] = useState(null);
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');


    // State for real-time password strength validation
    const [strengthChecks, setStrengthChecks] = useState({
        length: false,
        uppercase: false,
        number: false,
        specialChar: false,
    });

    const urlToken = searchParams.get("token");
    const allChecksPassed = Object.values(strengthChecks).every(Boolean);
    const passwordsMatch = newPassword && newPassword === confirmPassword;

    /**
     * Handles the form submission.
     */
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!passwordsMatch) return toast.error("Passwords do not match.");
        if (!allChecksPassed) return toast.error("Your password does not meet the strength requirements.");

        const response = await forgotNewPassword({ token, new_password: newPassword });
        if (response.status) setTimeout(() => router.push('/login'), 3000);
    };

    const PasswordRequirement = ({ label, met }) => (
        <li className={`flex items-center transition-colors ${met ? 'text-green-500' : 'text-muted-foreground'}`}>
            <CheckCircle className="w-4 h-4 mr-2" />
            <span>{label}</span>
        </li>
    );

    const verifyTokken = async () => {
        if (!urlToken) {
            setError("Invalid or missing password reset token.");
            setTokenStatus("invalid");
            return;
        }
        else {
            const response = await verifyForgotToken(urlToken);
            if (response?.status) {
                setTokenStatus("valid");
                setSuccess(response.message);
            }
            else {
                setTokenStatus("invalid");
                setError(response?.message || "Invalid or expired token.");
            }
        }
    }



    // Extract token from URL on component mount
    useEffect(() => {
        const urlToken = searchParams.get('token');
        if (urlToken) {
            setToken(urlToken);
        } else {
            setError("Invalid or missing password reset token.");
        }
    }, [searchParams]);

    // Real-time password validation effect
    useEffect(() => {
        setStrengthChecks({
            length: newPassword.length >= 8,
            uppercase: /[A-Z]/.test(newPassword),
            number: /[0-9]/.test(newPassword),
            specialChar: /[^A-Za-z0-9]/.test(newPassword),
        });
    }, [newPassword]);

    useEffect(() => {
        verifyTokken()
    }, [])

    // Render nothing or a loading skeleton if the token isn't validated yet
    if (!token && !error) {
        return null; // Or a loading component
    }

    if (true) {

    }

    return (
        <div className='min-h-[400px] '>
            {verfiyForgotTokken ?
                <div className='w-full h-full min-h-[400px] flex flex-col justify-center items-center'>
                    <Loader className="h-12 w-12 animate-spin text-primary" />
                </div>
                :
                <>
                    <div className="text-center">
                        <KeyRound className="w-12 h-12 mx-auto text-primary mb-4" />
                        <h1 className="text-3xl font-bold">Set a New Password</h1>
                        <p className="mt-2 text-muted-foreground">
                            Your new password must be strong and different from previous ones.
                        </p>
                    </div>

                    {success && (
                        <div className="flex items-center p-4 text-sm text-green-700 bg-green-500/10 rounded-lg">
                            <ShieldCheck className="w-5 h-5 mr-3 flex-shrink-0" />
                            <span>{success}</span>
                        </div>
                    )}

                    {error && !success && (
                        <div className="flex items-center p-4 text-sm text-destructive bg-destructive/10 rounded-lg">
                            <ShieldAlert className="w-5 h-5 mr-3 flex-shrink-0" />
                            <span>{error}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <Input
                            type="password"
                            placeholder="New Password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            disabled={isLoading || !!success}
                            required
                            icon={Lock}
                        />
                        <Input
                            type="password"
                            placeholder="Confirm New Password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            disabled={isLoading || !!success}
                            required
                            icon={Lock}
                            className={!error && passwordsMatch ? '!border-green-500' : ''}
                        />

                        <div className="p-4 bg-background rounded-lg">
                            <p className="text-sm font-semibold mb-2">Password requirements:</p>
                            <ul className="space-y-1 text-sm">
                                <PasswordRequirement label="At least 8 characters" met={strengthChecks.length} />
                                <PasswordRequirement label="An uppercase letter (A-Z)" met={strengthChecks.uppercase} />
                                <PasswordRequirement label="A number (0-9)" met={strengthChecks.number} />
                                <PasswordRequirement label="A special character (!,@,#,?)" met={strengthChecks.specialChar} />
                            </ul>
                        </div>

                        <Button
                            type="submit"
                            disabled={!allChecksPassed || !passwordsMatch || isLoading || !token}
                            isloading={isLoading}
                            loadingText="Resetting Password..."
                        >
                            Set New Password
                        </Button>
                    </form>
                </>
            }
        </div>
    );
}

export default ResetPasswordPage;