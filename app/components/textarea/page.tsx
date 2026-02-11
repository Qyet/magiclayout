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
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function ComponentsTextareaPage() {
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
            <BreadcrumbPage>Textarea</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>      
      <PageHeader 
        title="Textarea Component"  
        description="Displays a multi-line text input field." 
        actions={[
          { label: "View Docs", onClick: () => {} },
          { label: "Edit Template", onClick: () => {} },
        ]}
      />

      <div className="grid gap-6 mt-6">
        <section>
          <h3 className="text-lg font-semibold mb-4">Default</h3>
          <Textarea placeholder="Type your message here." />
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">With Label</h3>
          <div className="grid gap-2">
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" placeholder="Type your message here." />
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">Disabled</h3>
          <Textarea placeholder="Type your message here." disabled />
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">With Default Value</h3>
          <Textarea defaultValue="This is a default value for the textarea." />
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">With Rows</h3>
          <Textarea placeholder="Type your message here." rows={6} />
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">Form Example</h3>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="title">Title</Label>
              <Textarea id="title" placeholder="Enter a title for your post." rows={2} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="content">Content</Label>
              <Textarea id="content" placeholder="Write your post content here." rows={8} />
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">Readonly</h3>
          <Textarea defaultValue="This is a readonly textarea. You cannot edit its content." readOnly />
        </section>
      </div>
    </div>
  );
}
