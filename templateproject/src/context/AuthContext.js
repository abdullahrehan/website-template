"use client";

import { createContext, useContext, useState } from 'react';
import { authApi } from '@/api/auth/auth';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [verfiyForgotTokken, setVerfiyForgotTokken] = useState(true);
    const router = useRouter()

    const login = async (credentials) => {
        setIsLoading(true);
        try {
            const response = await authApi.login(credentials);
            if (response.status) { 
                toast.success(response.message || "Login successful")
                router.push("/main")
            }
            return response;
        } catch (error) {
            if (error?.response) toast.error(error?.response?.data?.message || 'unable to login');
            setUser(null);
        } finally {
            setIsLoading(false);
        }
    }

    const signup = async (userData) => {
        setIsLoading(true);
        try {
            const response = await authApi.signup(userData);
            console.log(response, 'response')
            if (response.status) { toast.success(response.message, { duration: 5000 }) }
            return response;
        } catch (error) {
            if (error?.response) toast.error(error?.response?.data?.message);
        } finally {
            setIsLoading(false);
        }
    }

    const verifyEmail = async (token) => {
        setIsLoading(true);
        try {
            const response = await authApi.verify_email(token);
            return { status: true, message: response.message };
        } catch (error) {
            return { status: false, message: error?.response?.data?.message };
        } finally {
            setIsLoading(false);
        }
    }

    const forgotPassword = async (body) => {
        setIsLoading(true);
        try {
            const response = await authApi.forgot_password(body);
            if (response.status) toast.success(response.message);
            return response;
        } catch (error) {
            if (error?.response) toast.error(error?.response?.data?.message);
            // throw error;
        } finally {
            setIsLoading(false);
        }
    }

    const verifyForgotToken = async (body) => {
        setVerfiyForgotTokken(true);
        try {
            const response = await authApi.verify_forgot_token(body);
            if (response.status) toast.success(response.message);
            return response;
        } catch (error) {
            if (error?.response) toast.error(error?.response?.data?.message);
            // throw error;
        } finally {
            setVerfiyForgotTokken(false);
        }
    }

    const forgotNewPassword = async (body) => {
        setIsLoading(true);
        try {
            const response = await authApi.forgot_new_password(body);
            if (response.status) {
                toast.success(response.message, { duration: 5000 });
            }
            return response;
        } catch (error) {
              if (error?.response) toast.error(error?.response?.data?.message);
            // throw error;
        } finally {
            setIsLoading(false);
        }
    }

    const logout = () => {
        authApi.logout();
        router.push("/login")
        setUser(null);
    }


    const value = {
        user,
        isAuthenticated: !!user,
        isLoading,
        verfiyForgotTokken,
        login,
        signup,
        verifyEmail,
        forgotPassword,
        verifyForgotToken,
        forgotNewPassword,
        logout,
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

// 3. Create the Custom Hook
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};