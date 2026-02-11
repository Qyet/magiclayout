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
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export default function ComponentsCheckboxPage() {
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
            <BreadcrumbPage>Checkbox</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>      
      <PageHeader 
        title="Checkbox Component"  
        description="A control that allows the user to toggle between checked and not checked." 
        actions={[
          { label: "View Docs", onClick: () => {} },
          { label: "Edit Template", onClick: () => {} },
        ]}
      />

      <div className="grid gap-6 mt-6">
        <section>
          <h3 className="text-lg font-semibold mb-4">Default</h3>
          <Checkbox id="terms" />
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">With Label</h3>
          <div className="flex items-center space-x-2">
            <Checkbox id="terms2" />
            <Label htmlFor="terms2">Accept terms and conditions</Label>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">Default Checked</h3>
          <div className="flex items-center space-x-2">
            <Checkbox id="notifications" defaultChecked />
            <Label htmlFor="notifications">Receive notifications</Label>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">Disabled</h3>
          <div className="flex items-center space-x-2">
            <Checkbox id="disabled" disabled />
            <Label htmlFor="disabled">Disabled checkbox</Label>
          </div>
          <div className="flex items-center space-x-2 mt-2">
            <Checkbox id="disabled-checked" defaultChecked disabled />
            <Label htmlFor="disabled-checked">Disabled checked checkbox</Label>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">Indeterminate</h3>
          <div className="flex items-center space-x-2">
            <Checkbox id="indeterminate" aria-checked="mixed" />
            <Label htmlFor="indeterminate">Indeterminate checkbox</Label>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">Multiple Options</h3>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Checkbox id="option1" />
              <Label htmlFor="option1">Option 1</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="option2" defaultChecked />
              <Label htmlFor="option2">Option 2</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="option3" />
              <Label htmlFor="option3">Option 3</Label>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">Form Example</h3>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <Checkbox id="marketing" />
              <div className="space-y-1 leading-none">
                <Label htmlFor="marketing">Marketing emails</Label>
                <p className="text-sm text-muted-foreground">Receive emails about new products, features, and more.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Checkbox id="security" defaultChecked />
              <div className="space-y-1 leading-none">
                <Label htmlFor="security">Security emails</Label>
                <p className="text-sm text-muted-foreground">Receive emails about your account security.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Checkbox id="updates" defaultChecked />
              <div className="space-y-1 leading-none">
                <Label htmlFor="updates">Product updates</Label>
                <p className="text-sm text-muted-foreground">Get notified when we update our products.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
