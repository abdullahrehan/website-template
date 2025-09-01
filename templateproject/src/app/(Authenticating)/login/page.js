"use client";
import React, { useState, useRef } from 'react';
import { Mail, Lock } from 'lucide-react';
import Button from '@/components/ui/Button';
import HoverLink from '@/components/ui/HoverLink';
import Input from '@/components/ui/InputField';
import GoogleButton from '@/components/ui/GoogleButton';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, isLoading } = useAuth();

  // Refs for managing focus
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const loginButtonRef = useRef(null);

  // Handle Enter key for focus/submit
  const handleKeyDown = (e, nextRef) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (nextRef?.current) {
        if (nextRef.current.tagName === 'BUTTON') {
          nextRef.current.click();
        } else {
          nextRef.current.focus();
        }
      }
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !email.includes('@')) {
      toast.error("Please enter a valid email address.", { duration: 5000 });
      return;
    }

    if (!password) {
      toast.error("Password cannot be empty.", { duration: 5000 });
      return;
    }

    await login({ email, password });
  };

  return (
    <>
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold font-macondo">Welcome Back!</h1>
        <p className="mt-2">Sign in to continue to your account</p>
      </div>

      {/* Login Form */}
      <form onSubmit={handleLogin} className="space-y-6">
        {/* Email Input */}
        <Input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          icon={Mail}
          ref={emailRef}
          onKeyDown={(e) => handleKeyDown(e, passwordRef)}
        />

        {/* Password Input */}
        <Input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          icon={Lock}
          ref={passwordRef}
          onKeyDown={(e) => handleKeyDown(e, loginButtonRef)}
        />

        {/* Forgot Password Link */}
        <div className="flex items-center justify-start text-sm">
          <HoverLink href="/forgot-password">
            Forgot Password?
          </HoverLink>
        </div>

        {/* Submit Button */}
        <div>
          <Button
            ref={loginButtonRef}
            onClick={handleLogin}
            disabled={!email || !password}
            isloading={isLoading}
            loadingText="Signing In"
          >
            Sign In
          </Button>
        </div>
      </form>

      {/* Social Login Separator */}
      <div className="flex items-center">
        <div className="flex-grow border-t border-gray-300"></div>
        <span className="mx-4 text-sm text-gray-400">Or continue with</span>
        <div className="flex-grow border-t border-gray-300"></div>
      </div>

      {/* Social Login Buttons */}
      <GoogleButton />

      {/* Sign Up Link */}
      <p className="text-sm text-center text-gray-500">
        Don't have an account?{' '}
        <HoverLink href="/signup">
          Sign up
        </HoverLink>
      </p>
    </>
  );
}

export default LoginPage;
