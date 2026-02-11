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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ComponentsTabsPage() {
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
            <BreadcrumbPage>Tabs</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>      
      <PageHeader 
        title="Tabs Component"  
        description="A set of layered sections of content, known as tab panels, that display one panel of content at a time." 
        actions={[
          { label: "View Docs", onClick: () => {} },
          { label: "Edit Template", onClick: () => {} },
        ]}
      />

      <div className="grid gap-6 mt-6">
        <section>
          <h3 className="text-lg font-semibold mb-4">Basic</h3>
          <Tabs defaultValue="account">
            <TabsList>
              <TabsTrigger value="account">Account</TabsTrigger>
              <TabsTrigger value="password">Password</TabsTrigger>
            </TabsList>
            <TabsContent value="account">
              <p className="text-sm text-muted-foreground">
                Make changes to your account here. Click save when you are done.
              </p>
            </TabsContent>
            <TabsContent value="password">
              <p className="text-sm text-muted-foreground">
                Change your password here. After saving, you will be logged out.
              </p>
            </TabsContent>
          </Tabs>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">Multiple Tabs</h3>
          <Tabs defaultValue="tab1">
            <TabsList>
              <TabsTrigger value="tab1">Tab 1</TabsTrigger>
              <TabsTrigger value="tab2">Tab 2</TabsTrigger>
              <TabsTrigger value="tab3">Tab 3</TabsTrigger>
              <TabsTrigger value="tab4">Tab 4</TabsTrigger>
            </TabsList>
            <TabsContent value="tab1">
              <p className="text-sm text-muted-foreground">Content for Tab 1</p>
            </TabsContent>
            <TabsContent value="tab2">
              <p className="text-sm text-muted-foreground">Content for Tab 2</p>
            </TabsContent>
            <TabsContent value="tab3">
              <p className="text-sm text-muted-foreground">Content for Tab 3</p>
            </TabsContent>
            <TabsContent value="tab4">
              <p className="text-sm text-muted-foreground">Content for Tab 4</p>
            </TabsContent>
          </Tabs>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">With Cards</h3>
          <Tabs defaultValue="general">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="general">General</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
              <TabsTrigger value="advanced">Advanced</TabsTrigger>
            </TabsList>
            <TabsContent value="general" className="mt-4 p-4 border rounded-lg">
              <h4 className="font-medium mb-2">General Settings</h4>
              <p className="text-sm text-muted-foreground">
                Configure your general application settings here.
              </p>
            </TabsContent>
            <TabsContent value="security" className="mt-4 p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Security Settings</h4>
              <p className="text-sm text-muted-foreground">
                Manage your security preferences and two-factor authentication.
              </p>
            </TabsContent>
            <TabsContent value="notifications" className="mt-4 p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Notification Settings</h4>
              <p className="text-sm text-muted-foreground">
                Control how and when you receive notifications.
              </p>
            </TabsContent>
            <TabsContent value="advanced" className="mt-4 p-4 border rounded-lg">
              <h4 className="font-medium mb-2">Advanced Settings</h4>
              <p className="text-sm text-muted-foreground">
                Configure advanced options for power users.
              </p>
            </TabsContent>
          </Tabs>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">Vertical Tabs</h3>
          <div className="flex gap-4">
            <Tabs defaultValue="tab1" className="flex flex-col">
              <TabsList className="flex flex-col h-auto">
                <TabsTrigger value="tab1">Tab 1</TabsTrigger>
                <TabsTrigger value="tab2">Tab 2</TabsTrigger>
                <TabsTrigger value="tab3">Tab 3</TabsTrigger>
              </TabsList>
            </Tabs>
            <div className="flex-1 p-4 border rounded-lg">
              <p className="text-sm text-muted-foreground">
                Content area for vertical tabs.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
