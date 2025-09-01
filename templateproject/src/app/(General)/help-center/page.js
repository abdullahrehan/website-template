"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { HelpCircle, User, Mail, MessageSquare } from "lucide-react";
import Button from "@/components/ui/Button";
import HoverLink from "@/components/ui/HoverLink";
import Input from "@/components/ui/InputField";

export default function ContactSupport() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Support request submitted:", { name, email, message });
    alert("Support request sent. Check console for details.");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      {/* Help Icon */}
      <HelpCircle className="w-20 h-20 text-gray-500" strokeWidth={1.5} />

      {/* Heading */}
      <div className="text-center">
        <h1 className="text-4xl font-bold font-macondo">Contact Support</h1>
        <p className="mt-2 text-gray-600 max-w-md">
          We're here to help! Fill out the form below, and our team will get back to you soon.
        </p>
      </div>

      {/* Contact Form */}
      <form onSubmit={handleSubmit} className="space-y-6 w-full max-w-md mt-6">
        {/* Name Input */}
        <Input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          icon={User}
        />

        {/* Email Input */}
        <Input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          icon={Mail}
        />

        {/* Message Input */}
        <div className="relative">
          <textarea
            className="w-full px-4 py-2 pl-10 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Your Message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            rows={4}
          />
          <MessageSquare className="absolute w-5 h-5 text-gray-400 top-2 left-3" />
        </div>

        {/* Submit Button */}
        <div>
          <Button
            onClick={handleSubmit}
            disabled={!name || !email || !message}
            isloading={false}
            loadingText="Submitting..."
          >
            Send Message
          </Button>
        </div>
      </form>

      {/* Back Link */}
      <p className="mt-6 text-sm text-gray-500">
        Back to{' '}
        <HoverLink href="/help-center">
          Help Center
        </HoverLink>
      </p>
    </div>
  );
}