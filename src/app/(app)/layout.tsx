"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/icons";
import { UserNav } from "@/components/user-nav";
import {
  LayoutDashboard,
  Map,
  BookCheck,
  Dna,
  ScanSearch,
  Settings,
  GitFork,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";

const navItems = [
  {
    href: "/dashboard",
    icon: LayoutDashboard,
    label: "Dashboard",
  },
  {
    href: "/map",
    icon: Map,
    label: "Map Query",
  },
  {
    href: "/harmonize",
    icon: BookCheck,
    label: "Harmonize Names",
  },
  {
    href: "/edna",
    icon: Dna,
    label: "eDNA Matching",
  },
  {
    href: "/identify",
    icon: ScanSearch,
    label: "AI Species ID",
  },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background">
        <Sidebar collapsible="icon" className="border-r">
          <SidebarHeader>
            <Link href="/dashboard" className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="shrink-0">
                <Icons.logo className="size-5 text-primary" />
              </Button>
              <span className="text-lg font-semibold">OceanInsights</span>
            </Link>
          </SidebarHeader>
          <SidebarContent className="p-2">
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <Link href={item.href}>
                    <SidebarMenuButton
                      isActive={pathname === item.href}
                      tooltip={{
                        children: item.label,
                        className: "bg-sidebar text-sidebar-foreground",
                      }}
                    >
                      <item.icon className="size-4" />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter className="p-2">
            <Separator className="my-2 bg-sidebar-border" />
            <SidebarMenu>
               <SidebarMenuItem>
                <Link href="#">
                  <SidebarMenuButton tooltip={{children: "GitHub", className: "bg-sidebar text-sidebar-foreground"}}>
                    <GitFork className="size-4" />
                    <span>GitHub</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link href="#">
                  <SidebarMenuButton tooltip={{children: "Settings", className: "bg-sidebar text-sidebar-foreground"}}>
                    <Settings className="size-4" />
                    <span>Settings</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <div className="flex flex-1 flex-col">
          <header className="sticky top-0 z-10 flex h-14 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
            <SidebarTrigger className="md:hidden"/>
            <div className="flex-1">
              {/* Header content can go here if needed */}
            </div>
            <UserNav />
          </header>
          <main className="flex-1 overflow-y-auto p-4 sm:p-6">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}
