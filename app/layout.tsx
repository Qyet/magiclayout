import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Toaster } from "sonner"
import { AppSidebar } from "@/components/layout/AppSidebar"
import AppHeader from "@/components/layout/AppHeader"
import AppFooter from "@/components/layout/AppFooter"
const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
})
export const metadata:Metadata = {
  title: "MagicLayout",
  description: "A Next.js layout with a sidebar and header",
}
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
          <TooltipProvider delayDuration={300}>
            <SidebarProvider>
              <div className="flex min-h-screen w-full">
                <AppSidebar />
                <SidebarInset className="flex-1 overflow-auto">
                  <AppHeader />
                  {/* 如果需要，可以在这里添加顶部导航栏 */}
                  {/* <header className="sticky top-0 z-10 border-b bg-background px-4 py-3">
                    <div className="flex items-center justify-between">
                      <div>页面标题</div>
                      <div>用户菜单等</div>
                    </div>
                  </header> */}
                  
                  {/* 页面内容 */}
                  <main className="flex-1 p-4 md:p-6">
                    {children}
                  </main>
                  <Toaster position="top-center" richColors />
                  <AppFooter />
                </SidebarInset>
              </div>
            </SidebarProvider>
          </TooltipProvider>
      </body>
    </html>
  );
}