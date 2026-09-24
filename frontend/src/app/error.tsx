"use client";

import { useEffect } from "react";
import { ErrorMessage } from "@/components/common/ErrorMessage";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("App boundary error caught:", error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center p-6">
      <ErrorMessage
        title="Application Error"
        message={error.message || "Failed to render listing view. Please try reloading."}
        onRetry={reset}
      />
    </div>
  );
}
