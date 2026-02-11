"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from "@/components/ui/breadcrumb";
import PageHeader from "@/components/business/PageHeader";

const FlipClock = dynamic(() => import("@/components/ui/flip-clock"), {
  ssr: false,
  loading: () => <div className="text-4xl font-mono">--:--:--</div>,
});

export default function ProtectedDashboardPage() {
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
    <div className="flex flex-col">
      <Breadcrumb className="my-2">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Dashboard</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>      
      <PageHeader 
        title="Dashboard" 
        description="Welcome to the dashboard. Here you can view your statistics and recent activity." 
        actions={[
          { label: "New Widget", onClick: () => {} },
          { label: "Export Data", onClick: () => {} },
          { label: "Refresh", onClick: () => {} },
        ]}
      />
      <div className="flex flex-wrap gap-4 mb-6">
        <Button onClick={showToast}>Show Basic Toast</Button>
        <Button onClick={showSuccessToast} variant="default">Show Success Toast</Button>
        <Button onClick={showErrorToast} variant="destructive">Show Error Toast</Button>
        <Button onClick={showWarningToast} variant="outline">Show Warning Toast</Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-card p-6 rounded-lg border">
          <h2 className="text-xl font-semibold mb-2">Welcome</h2>
          <p>This is an example dashboard with a sidebar navigation.</p>
        </div>
        <div className="bg-card p-6 rounded-lg border">
          <h2 className="text-xl font-semibold mb-2">Statistics</h2>
          <p>Your application statistics would go here.</p>
        </div>
        <div className="bg-card p-6 rounded-lg border">
          <h2 className="text-xl font-semibold mb-2">Recent Activity</h2>
          <p>Your recent activity feed would appear here.</p>
        </div>
      </div>
    </div>
  )
}