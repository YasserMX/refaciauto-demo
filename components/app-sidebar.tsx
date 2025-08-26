"use client"

import type * as React from "react"
import { Home, Search, Building2, Settings, BarChart3, FileText, Zap } from "lucide-react"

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
  SidebarRail,
} from "@/components/ui/sidebar"

// Datos del menú
const data = {
  navMain: [
    {
      title: "Principal",
      items: [
        {
          title: "Inicio",
          url: "#",
          icon: Home,
          isActive: true,
        },
        {
          title: "Búsqueda Avanzada",
          url: "#",
          icon: Search,
        },
        {
          title: "Proveedores",
          url: "#",
          icon: Building2,
        },
      ],
    },
    {
      title: "Integración",
      items: [
        {
          title: "Audatex Connect",
          url: "#",
          icon: Zap,
        },
        {
          title: "Reportes",
          url: "#",
          icon: BarChart3,
        },
        {
          title: "Documentación",
          url: "#",
          icon: FileText,
        },
      ],
    },
    {
      title: "Sistema",
      items: [
        {
          title: "Configuración",
          url: "#",
          icon: Settings,
        },
      ],
    },
  ],
}

interface AppSidebarProps extends React.ComponentProps<typeof Sidebar> {
  activeModule: string
  onModuleChange: (module: string) => void
}

export function AppSidebar({ activeModule, onModuleChange, ...props }: AppSidebarProps) {
  const getModuleKey = (title: string) => {
    switch (title) {
      case "Inicio":
        return "home"
      case "Búsqueda Avanzada":
        return "search"
      case "Proveedores":
        return "providers"
      case "Audatex Connect":
        return "audatex"
      case "Reportes":
        return "reports"
      case "Documentación":
        return "docs"
      case "Configuración":
        return "settings"
      default:
        return "home"
    }
  }

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <div className="flex items-center space-x-2 px-2 py-2">
          <img src="/qualitas-logo.png" alt="Quálitas" className="h-8 w-8" />
          <div className="group-data-[collapsible=icon]:hidden">
            <h2 className="text-lg font-bold text-qualitas-purple">Claveteador</h2>
            <p className="text-xs text-qualitas-teal">Refacciones</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        {data.navMain.map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel className="text-qualitas-purple">{group.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => {
                  const moduleKey = getModuleKey(item.title)
                  const isActive = activeModule === moduleKey
                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        isActive={isActive}
                        className={
                          isActive
                            ? "bg-qualitas-light text-qualitas-purple border-r-2 border-r-qualitas-purple"
                            : "hover:bg-qualitas-light hover:text-qualitas-purple"
                        }
                      >
                        <button onClick={() => onModuleChange(moduleKey)} className="w-full">
                          <item.icon />
                          <span>{item.title}</span>
                        </button>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter>
        <div className="p-2 text-center group-data-[collapsible=icon]:hidden">
          <p className="text-xs text-gray-500">© 2024 Quálitas</p>
        </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
