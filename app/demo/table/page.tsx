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
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { ImageIcon } from "lucide-react";
import { useEffect, useState } from "react";

export default function DemoPage() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="flex flex-col">
        <Breadcrumb className="my-2">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="/demo">Demo</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Table</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>      
        <PageHeader 
          title="Table" 
          description="This is a table page with breadcrumb navigation and page description." 
          actions={[
            { label: "Add Row", onClick: () => {} },
            { label: "Export CSV", onClick: () => {} },
            { label: "Filter", onClick: () => {} },
            { label: "Sort", onClick: () => {} },
          ]}
        />
        <div className="flex flex-col gap-4 mt-6">
          <div className="h-8 w-32 bg-muted rounded animate-pulse" />
          <div className="h-64 bg-muted rounded animate-pulse" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      <Breadcrumb className="my-2">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/demo">Demo</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Table</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>      
      <PageHeader 
        title="Table" 
        description="This is a table page with breadcrumb navigation and page description." 
        actions={[
          { label: "Add Row", onClick: () => {} },
          { label: "Export CSV", onClick: () => {} },
          { label: "Filter", onClick: () => {} },
          { label: "Sort", onClick: () => {} },
        ]}
      />

      <div className="bg-card rounded-lg border overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="[&_th]:whitespace-nowrap">
              <TableHead>Image</TableHead>
              <TableHead>SKU</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Brand</TableHead>
              <TableHead>Model</TableHead>
              <TableHead>Tags</TableHead>
              <TableHead>Total Qty</TableHead>
              <TableHead>Unit</TableHead>
              <TableHead>Weight</TableHead>
              <TableHead>Wt Unit</TableHead>
              <TableHead>Dimensions</TableHead>
              <TableHead>Stock Status</TableHead>
              <TableHead>Ovrstk Days</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Purch Price</TableHead>
              <TableHead>Purch Curr</TableHead>
              <TableHead>Sale Price</TableHead>
              <TableHead>Sale Curr</TableHead>
              <TableHead>Supplier</TableHead>
              <TableHead>Purchase Link</TableHead>
              <TableHead>Notes</TableHead>
              <TableHead>Attachments</TableHead>
              <TableHead>Barcode</TableHead>
              <TableHead>Specs</TableHead>
              <TableHead>Updated At</TableHead>
              <TableHead>Created At</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow className="[&_td:nth-last-child(-n+2)]:font-mono">
              <TableCell>
                <AspectRatio ratio={1} className="w-10 rounded-md bg-muted flex items-center justify-center">
                  <ImageIcon className="w-5 h-5 text-muted-foreground" />
                </AspectRatio>
              </TableCell>
              <TableCell className="font-medium">SKU-001</TableCell>
              <TableCell>Sample Product</TableCell>
              <TableCell>A high-quality sample product</TableCell>
              <TableCell>Electronics</TableCell>
              <TableCell>Brand A</TableCell>
              <TableCell>Model X</TableCell>
              <TableCell>tag1, tag2</TableCell>
              <TableCell>100</TableCell>
              <TableCell>pcs</TableCell>
              <TableCell>1.2</TableCell>
              <TableCell>kg</TableCell>
              <TableCell>10×5×3 cm</TableCell>
              <TableCell className="text-green-600">In Stock</TableCell>
              <TableCell>0</TableCell>
              <TableCell className="text-green-600">Active</TableCell>
              <TableCell>$50.00</TableCell>
              <TableCell>USD</TableCell>
              <TableCell>$80.00</TableCell>
              <TableCell>USD</TableCell>
              <TableCell>Supplier Inc.</TableCell>
              <TableCell><a href="#" className="text-blue-500 hover:underline">Link</a></TableCell>
              <TableCell>Sample notes</TableCell>
              <TableCell>2 attachments</TableCell>
              <TableCell>1234567890123</TableCell>
              <TableCell>specs...</TableCell>
              <TableCell>2023-01-01</TableCell>
              <TableCell>2023-01-01</TableCell>
            </TableRow>
            <TableRow className="[&_td:nth-last-child(-n+2)]:font-mono">
              <TableCell>
                <AspectRatio ratio={1} className="w-10 rounded-md bg-muted flex items-center justify-center">
                  <ImageIcon className="w-5 h-5 text-muted-foreground" />
                </AspectRatio>
              </TableCell>
              <TableCell className="font-medium">SKU-002</TableCell>
              <TableCell>Another Product</TableCell>
              <TableCell>Another quality product</TableCell>
              <TableCell>Home & Kitchen</TableCell>
              <TableCell>Brand B</TableCell>
              <TableCell>Model Y</TableCell>
              <TableCell>tag3, tag4</TableCell>
              <TableCell>50</TableCell>
              <TableCell>pcs</TableCell>
              <TableCell>0.8</TableCell>
              <TableCell>kg</TableCell>
              <TableCell>8×4×2 cm</TableCell>
              <TableCell className="text-yellow-600">Limited Stock</TableCell>
              <TableCell>15</TableCell>
              <TableCell className="text-green-600">Active</TableCell>
              <TableCell>$30.00</TableCell>
              <TableCell>USD</TableCell>
              <TableCell>$50.00</TableCell>
              <TableCell>USD</TableCell>
              <TableCell>Supplier Co.</TableCell>
              <TableCell><a href="#" className="text-blue-500 hover:underline">Link</a></TableCell>
              <TableCell>More notes</TableCell>
              <TableCell>1 attachment</TableCell>
              <TableCell>9876543210987</TableCell>
              <TableCell>specs...</TableCell>
              <TableCell>2023-01-15</TableCell>
              <TableCell>2023-01-15</TableCell>
            </TableRow>
            <TableRow className="[&_td:nth-last-child(-n+2)]:font-mono">
              <TableCell>
                <AspectRatio ratio={1} className="w-10 rounded-md bg-muted flex items-center justify-center">
                  <ImageIcon className="w-5 h-5 text-muted-foreground" />
                </AspectRatio>
              </TableCell>
              <TableCell className="font-medium">SKU-003</TableCell>
              <TableCell>Third Product</TableCell>
              <TableCell>Yet another quality product</TableCell>
              <TableCell>Fashion</TableCell>
              <TableCell>Brand C</TableCell>
              <TableCell>Model Z</TableCell>
              <TableCell>tag5, tag6</TableCell>
              <TableCell>0</TableCell>
              <TableCell>pcs</TableCell>
              <TableCell>2.1</TableCell>
              <TableCell>kg</TableCell>
              <TableCell>15×10×5 cm</TableCell>
              <TableCell className="text-red-600">Out of Stock</TableCell>
              <TableCell>45</TableCell>
              <TableCell className="text-red-600">Inactive</TableCell>
              <TableCell>$100.00</TableCell>
              <TableCell>USD</TableCell>
              <TableCell>$150.00</TableCell>
              <TableCell>USD</TableCell>
              <TableCell>Supplier Ltd.</TableCell>
              <TableCell><a href="#" className="text-blue-500 hover:underline">Link</a></TableCell>
              <TableCell>Additional notes</TableCell>
              <TableCell>3 attachments</TableCell>
              <TableCell>4567891230456</TableCell>
              <TableCell>specs...</TableCell>
              <TableCell>2023-02-01</TableCell>
              <TableCell>2023-02-01</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  );
}