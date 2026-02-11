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
import { Empty, EmptyContent, EmptyDescription, EmptyMedia, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import { Boxes } from "lucide-react";

export default function DemoPage() {
  return (
    <div className="flex flex-col">
      <Breadcrumb className="my-2">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Demo</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>      
      <PageHeader 
        title="Demo"  
        description="This is an Empty Page" 
        actions={[
          { label: "New Item", onClick: () => {} },
          { label: "Import Data", onClick: () => {} },
        ]}
      />
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
            <Boxes />
            </EmptyMedia>
            <EmptyTitle>Empty State</EmptyTitle>
            <EmptyDescription>
              There is no data to display.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
    </div>
  );
}