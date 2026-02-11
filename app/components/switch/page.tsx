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
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function ComponentsSwitchPage() {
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
            <BreadcrumbPage>Switch</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>      
      <PageHeader 
        title="Switch Component"  
        description="A control that allows the user to toggle between checked and not checked." 
        actions={[
          { label: "View Docs", onClick: () => {} },
          { label: "Edit Template", onClick: () => {} },
        ]}
      />

      <div className="grid gap-6 mt-6">
        <section>
          <h3 className="text-lg font-semibold mb-4">Default</h3>
          <Switch />
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">With Label</h3>
          <div className="flex items-center space-x-2">
            <Switch id="airplane-mode" />
            <Label htmlFor="airplane-mode">Airplane Mode</Label>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">Default Checked</h3>
          <div className="flex items-center space-x-2">
            <Switch id="notifications" defaultChecked />
            <Label htmlFor="notifications">Notifications</Label>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">Disabled</h3>
          <div className="flex items-center space-x-2">
            <Switch id="disabled-switch" disabled />
            <Label htmlFor="disabled-switch">Disabled</Label>
          </div>
          <div className="flex items-center space-x-2 mt-2">
            <Switch id="disabled-checked" defaultChecked disabled />
            <Label htmlFor="disabled-checked">Disabled Checked</Label>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">Settings Example</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="dark-mode">Dark Mode</Label>
                <p className="text-sm text-muted-foreground">Enable dark mode for the application.</p>
              </div>
              <Switch id="dark-mode" />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="auto-save">Auto Save</Label>
                <p className="text-sm text-muted-foreground">Automatically save changes.</p>
              </div>
              <Switch id="auto-save" defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="analytics">Analytics</Label>
                <p className="text-sm text-muted-foreground">Allow anonymous data collection.</p>
              </div>
              <Switch id="analytics" />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
