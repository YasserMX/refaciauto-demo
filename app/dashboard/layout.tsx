"use client"

import type React from "react"

import { SidebarProvider } from "@/components/ui/sidebar"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gray-50">{children}</div>
    </SidebarProvider>
  )
}
