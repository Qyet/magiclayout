"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { 
  Pagination, 
  PaginationContent, 
  PaginationEllipsis, 
  PaginationItem, 
  PaginationLink, 
  PaginationNext, 
  PaginationPrevious 
} from "@/components/ui/pagination";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { 
  Breadcrumb, 
  BreadcrumbItem, 
  BreadcrumbLink, 
  BreadcrumbList, 
  BreadcrumbPage, 
  BreadcrumbSeparator 
} from "@/components/ui/breadcrumb";
import PageHeader from "@/components/business/PageHeader";

const formSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  remember: z.boolean(),
});

export default function ComponentsDemoPage() {
  const [loading, setLoading] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [switchChecked, setSwitchChecked] = useState(false);
  const [selectValue, setSelectValue] = useState("");
  const [open, setOpen] = useState(false);

  const { register, handleSubmit } = useForm({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (data: any) => {
    console.log(data);
  };

  const loadSkeleton = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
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
            <BreadcrumbLink href="/demo">Demo</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Components Demo</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>      
      <PageHeader 
        title="Components Demo"  
        description="Showcase of various UI components" 
        actions={[
          { label: "View Source", onClick: () => {} },
          { label: "Copy Code", onClick: () => {} },
        ]}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
        {/* Form Components */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold">Form Components</h2>
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="Enter your email" 
                {...register('email')}
              />
            </div>
            
            <div>
              <Label htmlFor="password">Password</Label>
              <Input 
                id="password" 
                type="password" 
                placeholder="Enter your password" 
                {...register('password')}
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="remember" 
                {...register('remember')}
              />
              <Label htmlFor="remember">Remember me</Label>
            </div>
            
            <Button type="submit">Submit</Button>
          </form>
        </div>

        {/* Selection Components */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold">Selection Components</h2>
          
          <div className="space-y-4">
            <div>
              <Label htmlFor="select">Select Option</Label>
              <Select value={selectValue} onValueChange={setSelectValue}>
                <SelectTrigger id="select">
                  <SelectValue placeholder="Please select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="option1">Option 1</SelectItem>
                  <SelectItem value="option2">Option 2</SelectItem>
                  <SelectItem value="option3">Option 3</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex items-center space-x-2">
              <Switch 
                id="switch" 
                checked={switchChecked} 
                onCheckedChange={setSwitchChecked} 
              />
              <Label htmlFor="switch">Toggle: {switchChecked ? 'ON' : 'OFF'}</Label>
            </div>
            
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="checkbox" 
                checked={isChecked}
                onCheckedChange={(checked) => setIsChecked(!!checked)}
              />
              <Label htmlFor="checkbox">Checkbox: {isChecked ? 'Checked' : 'Unchecked'}</Label>
            </div>
          </div>
        </div>

        {/* Loading State Demo */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold">Loading State</h2>
          
          <div className="space-y-4">
            <Button onClick={loadSkeleton} variant="outline">
              Show Loading State
            </Button>
            
            {loading ? (
              <div className="space-y-2">
                <Skeleton className="h-4 w-[250px]" />
                <Skeleton className="h-4 w-[200px]" />
                <Skeleton className="h-4 w-[220px]" />
              </div>
            ) : (
              <p>Click the button above to see the loading state</p>
            )}
          </div>
        </div>

        {/* Dialog Demo */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold">Dialog Component</h2>
          
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">Open Dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Dialog Title</DialogTitle>
                <DialogDescription>
                  This is an example of a dialog component
                </DialogDescription>
              </DialogHeader>
              <p>Dialog content area</p>
              <Button onClick={() => setOpen(false)}>Close</Button>
            </DialogContent>
          </Dialog>
        </div>

        {/* Table Demo */}
        <div className="space-y-6 md:col-span-2">
          <h2 className="text-xl font-semibold">Table Component</h2>
          
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Position</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>John Doe</TableCell>
                <TableCell>Frontend Engineer</TableCell>
                <TableCell>Engineering</TableCell>
                <TableCell>Online</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Jane Smith</TableCell>
                <TableCell>Backend Engineer</TableCell>
                <TableCell>Engineering</TableCell>
                <TableCell>Offline</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Robert Johnson</TableCell>
                <TableCell>Product Manager</TableCell>
                <TableCell>Product</TableCell>
                <TableCell>Online</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>

        {/* Pagination Demo */}
        <div className="space-y-6 md:col-span-2">
          <h2 className="text-xl font-semibold">Pagination Component</h2>
          
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious href="#" />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">1</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#" isActive>
                  2
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">3</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
              <PaginationItem>
                <PaginationNext href="#" />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </div>
    </div>
  );
}