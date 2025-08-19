"use client"

import Link from "next/link"
import { MainNav } from "@/components/main-nav"
import { MobileNav } from "@/components/mobile-nav"
import { ThemeToggle } from "@/components/theme-toggle"
import { UserNav } from "@/components/user-nav"

interface SiteHeaderProps {
  user?: {
    name?: string
    email?: string
    image?: string
  }
  onLogin?: () => void
  onLogout?: () => void
}

export function SiteHeader({ user, onLogin, onLogout }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <span className="hidden font-bold sm:inline-block">
              Vumbua
            </span>
          </Link>
          <MainNav />
        </div>
        <MobileNav isAuthenticated={!!user} />
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
          </div>
          <nav className="flex items-center space-x-2">
            <ThemeToggle />
            <UserNav user={user} onLogin={onLogin} onLogout={onLogout} />
          </nav>
        </div>
      </div>
    </header>
  )
}
