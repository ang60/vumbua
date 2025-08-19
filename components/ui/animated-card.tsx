"use client"

import { motion, HTMLMotionProps } from "framer-motion"
import { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface AnimatedCardProps extends HTMLMotionProps<"div"> {
  children: ReactNode
  className?: string
  hoverScale?: number
  hoverY?: number
  whileHover?: any
  whileTap?: any
  role?: string
  "aria-label"?: string
}

export function AnimatedCard({
  children,
  className = "",
  hoverScale = 1.02,
  hoverY = -2,
  whileHover,
  whileTap,
  role = "article",
  "aria-label": ariaLabel,
  ...props
}: AnimatedCardProps) {
  const defaultHover = {
    scale: hoverScale,
    y: hoverY,
    transition: { duration: 0.2, ease: "easeOut" }
  }

  const defaultTap = {
    scale: 0.98,
    transition: { duration: 0.1 }
  }

  return (
    <motion.div
      className={cn(
        "bg-card text-card-foreground rounded-lg border shadow-sm",
        "transition-colors duration-200",
        "focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2",
        className
      )}
      whileHover={whileHover || defaultHover}
      whileTap={whileTap || defaultTap}
      role={role}
      aria-label={ariaLabel}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export function HoverCard({
  children,
  className = "",
  ...props
}: AnimatedCardProps) {
  return (
    <AnimatedCard
      className={cn(
        "cursor-pointer",
        "hover:shadow-lg hover:shadow-black/5",
        "dark:hover:shadow-lg dark:hover:shadow-white/5",
        className
      )}
      {...props}
    >
      {children}
    </AnimatedCard>
  )
}

export function InteractiveCard({
  children,
  className = "",
  ...props
}: AnimatedCardProps) {
  return (
    <AnimatedCard
      className={cn(
        "cursor-pointer select-none",
        "hover:shadow-md hover:shadow-black/10",
        "dark:hover:shadow-md dark:hover:shadow-white/10",
        "active:shadow-sm",
        className
      )}
      whileHover={{
        scale: 1.01,
        y: -1,
        transition: { duration: 0.15, ease: "easeOut" }
      }}
      whileTap={{
        scale: 0.99,
        y: 0,
        transition: { duration: 0.1 }
      }}
      {...props}
    >
      {children}
    </AnimatedCard>
  )
}
