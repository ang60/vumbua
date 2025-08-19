"use client"

import { SidebarNav } from "@/components/sidebar-nav"

interface SiteSidebarProps {
  className?: string
}

export function SiteSidebar({ className }: SiteSidebarProps) {
  return (
    <div className={className}>
      <div className="space-y-4 py-4">
        <div className="px-3 py-2">
          <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
            Navigation
          </h2>
          <SidebarNav />
        </div>
      </div>
    </div>
  )
}
