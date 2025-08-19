"use client"

import { usePathname } from "next/navigation"
import { ThemeProvider } from "@/components/theme-provider"
import { SiteHeader } from "@/components/site-header"
import { SiteSidebar } from "@/components/site-sidebar"
import { Toaster } from "sonner"

interface RootLayoutClientProps {
  children: React.ReactNode
}

export function RootLayoutClient({ children }: RootLayoutClientProps) {
  const pathname = usePathname()
  
  // Mock user data - replace with actual authentication logic
  const user = {
    name: "John Doe",
    email: "john@example.com",
    image: "/avatars/01.png",
  }

  const handleLogin = () => {
    // Redirect to login page
    window.location.href = "/auth/login"
  }

  const handleLogout = () => {
    // Implement logout logic
    console.log("Logout clicked")
  }

  // Don't show sidebar on landing page or auth pages
  const showSidebar = pathname !== "/" && !pathname.startsWith("/auth")

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <div className="relative flex min-h-screen flex-col">
        <SiteHeader 
          user={user} 
          onLogin={handleLogin} 
          onLogout={handleLogout} 
        />
        {showSidebar ? (
          <div className="flex flex-1">
            <aside className="hidden w-64 border-r bg-background lg:block">
              <SiteSidebar className="h-full" />
            </aside>
            <main className="flex-1 overflow-y-auto">
              <div className="container mx-auto p-6">
                {children}
              </div>
            </main>
          </div>
        ) : (
          <main className="flex-1 overflow-y-auto">
            {children}
          </main>
        )}
      </div>
      <Toaster />
    </ThemeProvider>
  )
}
