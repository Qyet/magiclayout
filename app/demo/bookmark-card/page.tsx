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
import { BookmarkCard } from "@/components/business/BookmarkCard";

const bookmarks = [
  {
    id: 1,
    title: "React Documentation",
    description: "Official React documentation with hooks and API references.",
    url: "https://react.dev",
  },
  {
    id: 2,
    title: "Next.js Docs",
    description: "Full-stack React framework with App Router and server components.",
    url: "https://nextjs.org",
  },
  {
    id: 3,
    title: "Tailwind CSS",
    description: "Utility-first CSS framework for rapid UI development.",
    url: "https://tailwindcss.com",
  },
  {
    id: 4,
    title: "shadcn/ui",
    description: "Beautifully designed components built with Radix UI and Tailwind.",
    url: "https://ui.shadcn.com",
  },
  {
    id: 5,
    title: "TypeScript",
    description: "JavaScript with syntax for types and better developer experience.",
    url: "https://www.typescriptlang.org",
  },
  {
    id: 6,
    title: "Lucide Icons",
    description: "Beautiful & consistent icons for your projects.",
    url: "https://lucide.dev",
  },
  {
    id: 7,
    title: "Prisma",
    description: "Next-generation ORM for Node.js and TypeScript.",
    url: "https://www.prisma.io",
  },
  {
    id: 8,
    title: "Zod",
    description: "TypeScript-first schema validation with static type inference.",
    url: "https://zod.dev",
  },
  {
    id: 9,
    title: "React Hook Form",
    description: "Performant, flexible and extensible forms with easy-to-use validation.",
    url: "https://react-hook-form.com",
  },
  {
    id: 10,
    title: "Radix UI",
    description: "Unstyled, accessible components for building high-quality design systems.",
    url: "https://www.radix-ui.com",
  },
  {
    id: 11,
    title: "Vercel",
    description: "Deploy your projects with zero configuration and instant scaling.",
    url: "https://vercel.com",
  },
  {
    id: 12,
    title: "GitHub",
    description: "Where the world builds software and collaborates on code.",
    url: "https://github.com",
  },
];

export default function BookmarkCardPage() {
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
            <BreadcrumbPage>Bookmark Card</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>      
      <PageHeader 
        title="Bookmark Cards"  
        description="A collection of bookmark cards showcasing useful resources." 
        actions={[
          { label: "Add Bookmark", onClick: () => {} },
          { label: "Import", onClick: () => {} },
          { label: "Export", onClick: () => {} },
        ]}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-4 mt-6">
        {bookmarks.map((bookmark) => (
          <BookmarkCard
            key={bookmark.id}
            title={bookmark.title}
            description={bookmark.description}
            url={bookmark.url}
          />
        ))}
      </div>
    </div>
  );
}
