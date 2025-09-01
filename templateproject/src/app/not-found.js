"use client";

import { useRouter } from "next/navigation";
import { Ghost, ArrowLeftCircle } from "lucide-react";
import Button from "@/components/ui/Button";

export default function NotFoundPage() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center h-[100vh] text-center space-y-6">
      {/* Ghost Icon */}
      <Ghost className="w-20 h-20 text-gray-500" strokeWidth={1.5} />

      {/* Heading */}
      <h1 className="text-4xl font-bold font-macondo">Page Not Found</h1>
      <p className="text-gray-600 max-w-md">
        Oops! The page you’re looking for doesn’t exist or has been moved.
      </p>

      {/* Actions */}
      <div className="flex w-sm flex-col items-center gap-4">
        <Button onClick={() => router.back()} variant="secondary">
          <ArrowLeftCircle className="w-5 h-5 mr-2" />
          Go Back
        </Button>

      </div>
    </div>
  );
}
