"use client"

import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <h1 className="text-9xl font-bold text-muted-foreground/30">404</h1>
      <h2 className="text-2xl font-semibold mt-4">Page Not Found</h2>
      <p className="text-muted-foreground mt-2 max-w-md">
        The page you are looking for does not exist or has been moved. Please check the URL or navigate back to the homepage.
      </p>
      <div className="flex gap-4 mt-8">
        <Button onClick={() => router.back()}>Go Back</Button>
        <Button variant="outline" onClick={() => router.push("/")}>
          <Home className="w-4 h-4 mr-2" />
          Back to Home
        </Button>
      </div>
    </div>
  );
}
