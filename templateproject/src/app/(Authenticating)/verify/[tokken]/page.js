// app/verify/[tokken]/page.js
"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import { Loader, CheckCircle, XCircle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";

export default function VerifyPage({ params }) {
  const { tokken } = use(params);
  const { verifyEmail } = useAuth();

  const [status, setStatus] = useState("verifying");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!tokken) {
      toast.error("No verification token found in the URL.");
      return;
    }

    const processVerification = async () => {
      const response = await verifyEmail({ uuid: tokken });
      if (response.status) {
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMessage(
          response.message || "Verification failed. Please try again."
        );
      }
    };

    processVerification();
  }, [tokken]);

  const renderStatus = () => {
    switch (status) {
      case "verifying":
        return (
          <>
            <Loader className="h-12 w-12 animate-spin text-primary" />
            <h2 className="mt-6 text-2xl font-bold text-foreground">
              Verifying your account...
            </h2>
            <p className="mt-2 text-muted-foreground">
              Please wait a moment.
            </p>
          </>
        );
      case "success":
        return (
          <>
            <CheckCircle className="h-12 w-12 text-primary" />
            <h2 className="mt-2 text-2xl font-bold text-foreground">
              Account Verified!
            </h2>
            <p className="mt-2 text-muted-foreground mb-2">
              Your email has been successfully verified.
            </p>
            <Button onClick="/login">Proceed to Login</Button>
          </>
        );
      case "error":
        return (
          <>
            <XCircle className="h-12 w-12 text-destructive" />
            <h2 className="mt-2 text-2xl font-bold text-foreground">
              Verification Failed
            </h2>
            <p className="mt-2 text-destructive mb-2 bg-destructive/10 p-3 rounded-md">
              {errorMessage}
            </p>
            <Button onClick="/signup">Try Signing Up Again</Button>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen w-full fixed top-0 left-0 z-10 bg-background/80 items-center justify-center">
      <div className="w-full flex flex-col justify-center items-center max-w-md rounded-lg bg-card p-8 text-center shadow-lg border border-border">
        {renderStatus()}
      </div>
    </div>
  );
}
