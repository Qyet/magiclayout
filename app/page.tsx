"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const FlipClock = dynamic(() => import("@/components/ui/flip-clock"), {
  ssr: false,
  loading: () => <div className="text-4xl font-mono">--:--:--</div>,
});

export default function Home() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const showToast = () => {
    toast("This is a notification!", {
      description: "Notifications appear at the top center of the screen.",
      action: {
        label: "Undo",
        onClick: () => console.log("Undo clicked"),
      },
    });
  };

  const showSuccessToast = () => {
    toast.success("Successfully saved!", {
      description: "Your changes have been saved successfully.",
    });
  };

  const showErrorToast = () => {
    toast.error("An error occurred!", {
      description: "Something went wrong, please try again.",
    });
  };

  const showWarningToast = () => {
    toast.warning("Warning message", {
      description: "This is a warning notification.",
    });
  };

  return (
      <main className="grid justify-items-center row-start-2 flex flex-col pt-16 items-center gap-8 sm:items-start">
        <div className="mt-8">
          {isClient ? <FlipClock size="sm" variant="default" /> : <div className="text-4xl font-mono">--:--:--</div>}
        </div>
        <h1 className="text-4xl font-bold">Welcome to MagicLayout</h1>
        <p className="text-muted-foreground">
          A Next.js 14 project with TypeScript, Tailwind CSS, and shadcn/ui
        </p>
        
        <div className="flex flex-wrap gap-4 mt-4 justify-center">
          <Button onClick={showToast}>Show Basic Toast</Button>
          <Button onClick={showSuccessToast} variant="default">Show Success Toast</Button>
          <Button onClick={showErrorToast} variant="destructive">Show Error Toast</Button>
          <Button onClick={showWarningToast} variant="outline">Show Warning Toast</Button>
        </div>

        <div className="border-t pt-6 mt-4 w-full">
          <h2 className="text-lg font-semibold mb-4 text-center">Demo Pages</h2>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/demo/table">
              <Button variant="outline">Test Loading State</Button>
            </Link>
            <Link href="/this-page-does-not-exist">
              <Button variant="outline">Test 404 Page</Button>
            </Link>
            <Link href="/error-test">
              <Button variant="destructive">Trigger Error Page</Button>
            </Link>
          </div>
        </div>
      </main>

  )
}