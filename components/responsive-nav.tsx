"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { 
  Menu, 
  X, 
  Home, 
  Users, 
  Trophy, 
  Award, 
  Settings,
  LogOut,
  User
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

interface NavItem {
  href: string
  label: string
  icon: React.ComponentType<{ className?: string }>
  description?: string
}

const navItems: NavItem[] = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: Home,
    description: "Overview and statistics"
  },
  {
    href: "/submissions",
    label: "Submissions",
    icon: Users,
    description: "View and manage projects"
  },
  {
    href: "/judging",
    label: "Judging",
    icon: Award,
    description: "Review and score projects"
  },
  {
    href: "/leaderboard",
    label: "Leaderboard",
    icon: Trophy,
    description: "See top performers"
  }
]

interface ResponsiveNavProps {
  user?: any
  onLogout?: () => void
}

export function ResponsiveNav({ user, onLogout }: ResponsiveNavProps) {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === "/dashboard") {
      return pathname === "/dashboard"
    }
    return pathname.startsWith(href)
  }

  const handleNavClick = () => {
    setIsOpen(false)
  }

  return (
    <nav className="flex items-center space-x-2" role="navigation" aria-label="Main navigation">
      {/* Desktop Navigation */}
      <div className="hidden lg:flex items-center space-x-1">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <motion.div
              key={item.href}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant={isActive(item.href) ? "default" : "ghost"}
                size="sm"
                asChild
                className="flex items-center space-x-2"
                aria-label={item.description}
              >
                <Link href={item.href}>
                  <Icon className="h-4 w-4" />
                  <span className="hidden xl:inline">{item.label}</span>
                </Link>
              </Button>
            </motion.div>
          )
        })}
      </div>

      {/* Mobile Navigation */}
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-80 p-0">
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="text-lg font-semibold">Navigation</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            {/* Navigation Items */}
            <div className="flex-1 p-4 space-y-2">
              <AnimatePresence>
                {navItems.map((item, index) => {
                  const Icon = item.icon
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Button
                        variant={isActive(item.href) ? "default" : "ghost"}
                        className="w-full justify-start space-x-3 h-auto p-4"
                        asChild
                        onClick={handleNavClick}
                      >
                        <Link href={item.href}>
                          <Icon className="h-5 w-5" />
                          <div className="text-left">
                            <div className="font-medium">{item.label}</div>
                            {item.description && (
                              <div className="text-sm text-muted-foreground">
                                {item.description}
                              </div>
                            )}
                          </div>
                        </Link>
                      </Button>
                    </motion.div>
                  )
                })}
              </AnimatePresence>
            </div>

            {/* User Section */}
            {user && (
              <div className="p-4 border-t space-y-2">
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-muted">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                    <User className="h-4 w-4 text-primary-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{user.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                  </div>
                </div>
                
                <div className="space-y-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start space-x-3"
                    asChild
                  >
                    <Link href="/profile">
                      <Settings className="h-4 w-4" />
                      <span>Settings</span>
                    </Link>
                  </Button>
                  
                  {onLogout && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full justify-start space-x-3 text-red-600 hover:text-red-700 hover:bg-red-50"
                      onClick={() => {
                        onLogout()
                        setIsOpen(false)
                      }}
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Sign Out</span>
                    </Button>
                  )}
                </div>
              </div>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </nav>
  )
}
