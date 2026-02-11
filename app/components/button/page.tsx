"use client"

import { 
  Breadcrumb, 
  BreadcrumbItem, 
  BreadcrumbLink, 
  BreadcrumbList, 
  BreadcrumbPage, 
  BreadcrumbSeparator 
} from "@/components/ui/breadcrumb";
import PageHeader from "@/components/business/PageHeader";
import { Button } from "@/components/ui/button";
import {
  ChevronRight,
  Mail,
  Plus,
  Loader2,
  Trash2,
  Settings,
  User,
  Check,
  ArrowRight,
} from "lucide-react";

export default function ComponentsButtonPage() {
  return (
    <div className="flex flex-col">
      <Breadcrumb className="my-2">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Components</BreadcrumbPage>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Button</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>      
      <PageHeader 
        title="Button Component"  
        description="Displays a button that triggers an event or action." 
        actions={[
          { label: "View Docs", onClick: () => {} },
          { label: "Edit Template", onClick: () => {} },
        ]}
      />

      <div className="grid gap-6 mt-6">
        <section>
          <h3 className="text-lg font-semibold mb-4">Variants</h3>
          <div className="flex flex-wrap gap-2">
            <Button>Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">Sizes</h3>
          <div className="flex flex-wrap items-center gap-2">
            <Button size="icon">
              <Plus className="h-4 w-4" />
            </Button>
            <Button size="sm">Small</Button>
            <Button size="default">Default</Button>
            <Button size="lg">Large</Button>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">With Icons</h3>
          <div className="flex flex-wrap gap-2">
            <Button>
              <Mail className="mr-2 h-4 w-4" />
              Login with Email
            </Button>
            <Button variant="outline">
              <User className="mr-2 h-4 w-4" />
              Profile
            </Button>
            <Button variant="destructive">
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </Button>
            <Button variant="secondary">
              Settings
              <Settings className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="outline">
              Continue
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">Loading State</h3>
          <div className="flex flex-wrap gap-2">
            <Button disabled>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Please wait
            </Button>
            <Button variant="outline" disabled>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Loading
            </Button>
            <Button>
              <Check className="mr-2 h-4 w-4" />
              Completed
            </Button>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">Disabled State</h3>
          <div className="flex flex-wrap gap-2">
            <Button disabled>Default</Button>
            <Button variant="secondary" disabled>Secondary</Button>
            <Button variant="outline" disabled>Outline</Button>
            <Button variant="ghost" disabled>Ghost</Button>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">Icon Only</h3>
          <div className="flex flex-wrap gap-2">
            <Button size="icon">
              <Plus className="h-4 w-4" />
            </Button>
            <Button size="icon" variant="secondary">
              <Settings className="h-4 w-4" />
            </Button>
            <Button size="icon" variant="outline">
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button size="icon" variant="ghost">
              <Mail className="h-4 w-4" />
            </Button>
            <Button size="icon" variant="destructive">
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">Full Width</h3>
          <div className="grid gap-2">
            <Button className="w-full">Full Width Button</Button>
            <Button variant="outline" className="w-full">
              Full Width Outline Button
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
