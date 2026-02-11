"use client"

import { useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuAction,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  useSidebar,
} from "@/components/ui/sidebar"
import { Home, LayoutDashboard, FileText, Folder, ChevronRight, Bookmark, CreditCard, Table2, Layers, Settings, MousePointer, Keyboard, AlignLeft, ToggleLeft, ChevronsUpDown, CheckSquare, MessageSquare, Ratio, ChevronDown, Filter, Menu, ListOrdered, Loader2, HelpCircle } from "lucide-react"

const menuItems = [
  {
    title: "Home",
    url: "/",
    icon: Home,
  },
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Components",
    url: "/components",
    icon: Layers,
    hasPage: false,
    children: [
      {
        title: "Aspect Ratio",
        url: "/components/aspect-ratio",
        icon: Ratio,
      },
      {
        title: "Button",
        url: "/components/button",
        icon: MousePointer,
      },
      {
        title: "Card",
        url: "/components/card",
        icon: CreditCard,
      },
      {
        title: "Checkbox",
        url: "/components/checkbox",
        icon: CheckSquare,
      },
      {
        title: "Dialog",
        url: "/components/dialog",
        icon: MessageSquare,
      },
      {
        title: "Dropdown Menu",
        url: "/components/dropdown-menu",
        icon: ChevronDown,
      },
      {
        title: "Input",
        url: "/components/input",
        icon: Keyboard,
      },
      {
        title: "Navigation Menu",
        url: "/components/navigation-menu",
        icon: Menu,
      },
      {
        title: "Pagination",
        url: "/components/pagination",
        icon: ListOrdered,
      },
      {
        title: "Select",
        url: "/components/select",
        icon: ChevronsUpDown,
      },
      {
        title: "Sheet",
        url: "/components/sheet",
        icon: Filter,
      },
      {
        title: "Skeleton",
        url: "/components/skeleton",
        icon: Loader2,
      },
      {
        title: "Switch",
        url: "/components/switch",
        icon: ToggleLeft,
      },
      {
        title: "Table",
        url: "/components/table",
        icon: Table2,
      },
      {
        title: "Tabs",
        url: "/components/tabs",
        icon: Layers,
      },
      {
        title: "Textarea",
        url: "/components/textarea",
        icon: AlignLeft,
      },
      {
        title: "Tooltip",
        url: "/components/tooltip",
        icon: HelpCircle,
      },
    ],
  },
  {
    title: "Demo",
    url: "/demo",
    icon: Folder,
    hasPage: true,
    children: [
      {
        title: "Components Demo",
        url: "/demo/components-demo",
        icon: FileText,
      },
      {
        title: "Table",
        url: "/demo/table",
        icon: FileText,
      },
      {
        title: "Form",
        url: "/demo/form",
        icon: FileText,
      },
      {
        title: "Bookmark Card",
        url: "/demo/bookmark-card",
        icon: Bookmark,
      },
    ],
  },
  {
    title: "Setting",
    url: "/setting",
    icon: Settings,
  },
]

export function AppSidebar() {
  const router = useRouter()
  const pathname = usePathname()
  const { isMobile, setOpenMobile } = useSidebar()
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({})

  const toggleMenu = (url: string) => {
    setExpandedMenus((prev) => ({
      ...prev,
      [url]: !prev[url],
    }))
  }

  const handleNavigation = (url: string) => {
    router.push(url)
    if (isMobile) {
      setOpenMobile(false)
    }
  }
  
  return (
    <Sidebar>
      <SidebarHeader className="flex items-center justify-center h-16">
        <div className="flex items-center cursor-pointer hover:opacity-80 transition-opacity" onClick={() => handleNavigation("/")}>
          <img src="/logo.svg" alt="logo" className="w-8 h-8" />
          <span className="font-semibold ml-2">MagicLayout</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.url}>
                  {item.children && item.children.length > 0 ? (
                    <>
                      <SidebarMenuButton 
                        isActive={pathname === item.url || pathname.startsWith(item.url + "/")}
                        onClick={(e) => {
                          e.preventDefault()
                          if (item.hasPage) {
                            handleNavigation(item.url)
                          }
                          toggleMenu(item.url)
                        }}
                        className="cursor-pointer"
                      >
                        <item.icon className="w-4 h-4" />
                        <span>{item.title}</span>
                        <ChevronRight 
                          className={`w-4 h-4 ml-auto transition-transform ${
                            expandedMenus[item.url] ? "rotate-90" : ""
                          }`} 
                        />
                      </SidebarMenuButton>
                      {expandedMenus[item.url] && (
                        <SidebarMenuSub>
                          {item.children.map((child) => (
                            <SidebarMenuSubItem key={child.url}>
                              <SidebarMenuSubButton
                                isActive={pathname === child.url}
                                onClick={() => handleNavigation(child.url)}
                                className="cursor-pointer"
                              >
                                <child.icon className="w-4 h-4" />
                                <span>{child.title}</span>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          ))}
                        </SidebarMenuSub>
                      )}
                    </>
                  ) : (
                    <SidebarMenuButton 
                      isActive={pathname === item.url}
                      onClick={() => handleNavigation(item.url)}
                      className="cursor-pointer"
                    >
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
