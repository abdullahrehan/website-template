"use client";

import React, { useState, useRef } from 'react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/InputField';
import GoogleButton from '@/components/ui/GoogleButton';
import HoverLink from '@/components/ui/HoverLink';
import { User, Mail, Lock } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

function SignupPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const { signup, isLoading } = useAuth();
  const router = useRouter();
  // Refs for focus control
  const fullNameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const confirmPasswordRef = useRef(null);
  const submitButtonRef = useRef(null);

  const handleKeyDown = (e, nextRef) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (nextRef?.current) {
        if (nextRef.current.tagName === 'BUTTON') {
          nextRef.current.click(); // Trigger button click
        } else {
          nextRef.current.focus(); // Move focus
        }
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !email.includes('@')) {
      toast.error("Please enter a valid email address.", { duration: 5000 });
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match.", { duration: 5000 });
      return;
    }

    if (!termsAccepted) {
      toast.error("You must accept the Terms and Conditions.", { duration: 5000 });
      return;
    }

    const respone=await signup({
      first_name: fullName,
      last_name: 'asd',
      email,
      password,
      user_type: "user"
    });

    if(respone.status){
      setFullName('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');
      setTermsAccepted(false);

      setTimeout(() => {
        router.push('/login');
      }, 5000);
    }
  };

  return (
    <>
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold">Create an account</h1>
      </div>

      {/* Signup Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full Name */}
        <Input
          type="text"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
          icon={User}
          ref={fullNameRef}
          onKeyDown={(e) => handleKeyDown(e, emailRef)}
        />

        {/* Email */}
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

        {/* Password */}
        <Input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          icon={Lock}
          ref={passwordRef}
          onKeyDown={(e) => handleKeyDown(e, confirmPasswordRef)}
        />

        {/* Confirm Password */}
        <Input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          icon={Lock}
          ref={confirmPasswordRef}
          onKeyDown={(e) => handleKeyDown(e, submitButtonRef)}
        />

        {/* Terms and Conditions */}
        <div className="flex items-center">
          <input
            id="terms"
            type="checkbox"
            checked={termsAccepted}
            onChange={(e) => setTermsAccepted(e.target.checked)}
            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
          />
          <label htmlFor="terms" className="ml-2 text-sm text-gray-600">
            I accept the{' '}
            <HoverLink href="/terms-and-conditions">
              Terms and Conditions
            </HoverLink>
          </label>
        </div>

        {/* Submit Button */}
        <div>
          <Button
            ref={submitButtonRef}
            onClick={handleSubmit}
            disabled={!termsAccepted || !password}
            isloading={isLoading}
            loadingText="Signing up"
          >
            Create Account
          </Button>
        </div>
      </form>

      {/* Social Signup Separator */}
      <div className="flex items-center">
        <div className="flex-grow border-t border-gray-300"></div>
        <span className="mx-4 text-sm text-gray-400">Or sign up with</span>
        <div className="flex-grow border-t border-gray-300"></div>
      </div>

      {/* Social Signup Buttons */}
      <GoogleButton />

      {/* Login Link */}
      <p className="text-sm text-center text-gray-500">
        Already have an account?{' '}
        <HoverLink href="/login">
          Sign in
        </HoverLink>
      </p>
    </>
  );
}

export default SignupPage;
