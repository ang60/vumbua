"use client"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ArrowDown, Volume2, VolumeX } from "lucide-react"
import { useState } from "react"

// Skip to main content link
export function SkipToContent() {
  const mainRef = useRef<HTMLElement>(null)

  const handleSkip = () => {
    mainRef.current?.focus()
    mainRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50"
        onClick={handleSkip}
        aria-label="Skip to main content"
      >
        <ArrowDown className="mr-2 h-4 w-4" />
        Skip to content
      </Button>
      <main ref={mainRef} tabIndex={-1} />
    </>
  )
}

// Screen reader only text
export function SrOnly({ children }: { children: React.ReactNode }) {
  return <span className="sr-only">{children}</span>
}

// Live region for announcements
export function LiveRegion({ 
  children, 
  role = "status", 
  "aria-live": ariaLive = "polite" 
}: { 
  children: React.ReactNode
  role?: "status" | "alert" | "log"
  "aria-live"?: "polite" | "assertive" | "off"
}) {
  return (
    <div 
      role={role} 
      aria-live={ariaLive}
      className="sr-only"
      aria-atomic="true"
    >
      {children}
    </div>
  )
}

// Focus trap for modals
export function FocusTrap({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const focusableElements = container.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    )
    
    const firstElement = focusableElements[0] as HTMLElement
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Tab") {
        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault()
            lastElement.focus()
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault()
            firstElement.focus()
          }
        }
      }
    }

    container.addEventListener("keydown", handleKeyDown)
    firstElement?.focus()

    return () => {
      container.removeEventListener("keydown", handleKeyDown)
    }
  }, [])

  return <div ref={containerRef}>{children}</div>
}

// Keyboard navigation hook
export function useKeyboardNavigation(items: any[], onSelect: (item: any) => void) {
  const [selectedIndex, setSelectedIndex] = useState(0)

  const handleKeyDown = (e: KeyboardEvent) => {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault()
        setSelectedIndex((prev) => (prev + 1) % items.length)
        break
      case "ArrowUp":
        e.preventDefault()
        setSelectedIndex((prev) => (prev - 1 + items.length) % items.length)
        break
      case "Enter":
      case " ":
        e.preventDefault()
        onSelect(items[selectedIndex])
        break
    }
  }

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [selectedIndex, items, onSelect])

  return { selectedIndex, setSelectedIndex }
}

// Reduced motion hook
export function useReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    setPrefersReducedMotion(mediaQuery.matches)

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches)
    }

    mediaQuery.addEventListener("change", handleChange)
    return () => mediaQuery.removeEventListener("change", handleChange)
  }, [])

  return prefersReducedMotion
}

// High contrast mode hook
export function useHighContrast() {
  const [prefersHighContrast, setPrefersHighContrast] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-contrast: high)")
    setPrefersHighContrast(mediaQuery.matches)

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersHighContrast(e.matches)
    }

    mediaQuery.addEventListener("change", handleChange)
    return () => mediaQuery.removeEventListener("change", handleChange)
  }, [])

  return prefersHighContrast
}

// Screen reader announcements
export function useScreenReaderAnnouncement() {
  const [announcement, setAnnouncement] = useState("")

  const announce = (message: string) => {
    setAnnouncement(message)
    // Clear the announcement after a short delay
    setTimeout(() => setAnnouncement(""), 1000)
  }

  return { announcement, announce }
}
