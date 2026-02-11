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
import { AspectRatio } from "@/components/ui/aspect-ratio";

export default function ComponentsAspectRatioPage() {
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
            <BreadcrumbPage>Aspect Ratio</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>      
      <PageHeader 
        title="Aspect Ratio Component"  
        description="Displays content within a desired ratio." 
        actions={[
          { label: "View Docs", onClick: () => {} },
          { label: "Edit Template", onClick: () => {} },
        ]}
      />

      <div className="grid gap-6 mt-6">
        <section>
          <h3 className="text-lg font-semibold mb-4">16:9 Ratio</h3>
          <AspectRatio ratio={16 / 9} className="bg-muted rounded-md overflow-hidden">
            <div className="flex items-center justify-center h-full text-muted-foreground">
              16:9 Aspect Ratio
            </div>
          </AspectRatio>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">4:3 Ratio</h3>
          <AspectRatio ratio={4 / 3} className="bg-muted rounded-md overflow-hidden">
            <div className="flex items-center justify-center h-full text-muted-foreground">
              4:3 Aspect Ratio
            </div>
          </AspectRatio>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">1:1 Ratio (Square)</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <AspectRatio ratio={1 / 1} className="bg-muted rounded-md overflow-hidden">
              <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
                1:1
              </div>
            </AspectRatio>
            <AspectRatio ratio={1 / 1} className="bg-muted rounded-md overflow-hidden">
              <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
                1:1
              </div>
            </AspectRatio>
            <AspectRatio ratio={1 / 1} className="bg-muted rounded-md overflow-hidden">
              <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
                1:1
              </div>
            </AspectRatio>
            <AspectRatio ratio={1 / 1} className="bg-muted rounded-md overflow-hidden">
              <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
                1:1
              </div>
            </AspectRatio>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">21:9 Ratio (Ultra Wide)</h3>
          <AspectRatio ratio={21 / 9} className="bg-muted rounded-md overflow-hidden">
            <div className="flex items-center justify-center h-full text-muted-foreground">
              21:9 Aspect Ratio (Ultra Wide)
            </div>
          </AspectRatio>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">3:2 Ratio</h3>
          <AspectRatio ratio={3 / 2} className="bg-muted rounded-md overflow-hidden">
            <div className="flex items-center justify-center h-full text-muted-foreground">
              3:2 Aspect Ratio
            </div>
          </AspectRatio>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">With Image Placeholder</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <AspectRatio ratio={16 / 9} className="bg-gradient-to-br from-muted to-muted-foreground/20 rounded-md overflow-hidden">
              <div className="flex items-center justify-center h-full text-muted-foreground">
                16:9 Image
              </div>
            </AspectRatio>
            <AspectRatio ratio={4 / 3} className="bg-gradient-to-br from-muted to-muted-foreground/20 rounded-md overflow-hidden">
              <div className="flex items-center justify-center h-full text-muted-foreground">
                4:3 Image
              </div>
            </AspectRatio>
            <AspectRatio ratio={1 / 1} className="bg-gradient-to-br from-muted to-muted-foreground/20 rounded-md overflow-hidden">
              <div className="flex items-center justify-center h-full text-muted-foreground">
                1:1 Image
              </div>
            </AspectRatio>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">Video Container</h3>
          <AspectRatio ratio={16 / 9} className="bg-black rounded-md overflow-hidden">
            <div className="flex items-center justify-center h-full text-white">
              Video Player Placeholder (16:9)
            </div>
          </AspectRatio>
        </section>
      </div>
    </div>
  );
}
