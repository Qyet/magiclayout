"use client"

import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center mb-6">
        <AlertTriangle className="w-10 h-10 text-destructive" />
      </div>
      <h2 className="text-2xl font-semibold">Something Went Wrong</h2>
      <p className="text-muted-foreground mt-2 max-w-md">
        An error occurred while loading the page. Please try refreshing or come back later.
      </p>
      {error.message && (
        <p className="text-sm text-destructive mt-4 p-3 bg-destructive/10 rounded-md max-w-md">
          {error.message}
        </p>
      )}
      <div className="flex gap-4 mt-8">
        <Button onClick={() => reset()}>
          <RefreshCw className="w-4 h-4 mr-2" />
          Refresh Page
        </Button>
        <Button variant="outline" asChild>
          <a href="/">
            <Home className="w-4 h-4 mr-2" />
            Back to Home
          </a>
        </Button>
      </div>
    </div>
  );
}
