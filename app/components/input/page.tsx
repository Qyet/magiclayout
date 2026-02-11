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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ComponentsInputPage() {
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
            <BreadcrumbPage>Input</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>      
      <PageHeader 
        title="Input Component"  
        description="Displays a form input field or a component that looks like an input field." 
        actions={[
          { label: "View Docs", onClick: () => {} },
          { label: "Edit Template", onClick: () => {} },
        ]}
      />

      <div className="grid gap-6 mt-6">
        <section>
          <h3 className="text-lg font-semibold mb-4">Default</h3>
          <Input type="email" placeholder="Email" />
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">With Label</h3>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="Email" />
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">Types</h3>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="text">Text</Label>
              <Input id="text" type="text" placeholder="Text" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" placeholder="Password" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email2">Email</Label>
              <Input id="email2" type="email" placeholder="Email" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="number">Number</Label>
              <Input id="number" type="number" placeholder="Number" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="tel">Telephone</Label>
              <Input id="tel" type="tel" placeholder="Telephone" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="url">URL</Label>
              <Input id="url" type="url" placeholder="URL" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="date">Date</Label>
              <Input id="date" type="date" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="time">Time</Label>
              <Input id="time" type="time" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="file">File</Label>
              <Input id="file" type="file" />
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">Disabled</h3>
          <Input type="email" placeholder="Email" disabled />
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">With Default Value</h3>
          <Input type="text" defaultValue="Default value" />
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">Readonly</h3>
          <Input type="text" defaultValue="Readonly value" readOnly />
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">With Placeholder</h3>
          <Input type="text" placeholder="Enter your name" />
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">Form Grid</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input id="firstName" placeholder="First name" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input id="lastName" placeholder="Last name" />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
