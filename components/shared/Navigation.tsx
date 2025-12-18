"use client"

import { NavLink } from "@/components/ui/nav-link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ThemeToggle } from "@/components/theme/theme-toggle"

export function Navigation() {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b"
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <NavLink href="/" className="text-2xl font-bold text-primary">
          SkillScan <span className="text-accent">AI</span>
        </NavLink>
        <div className="flex items-center gap-2 sm:gap-4">
          <NavLink href="/#how-it-works">
            <Button variant="ghost" className="hidden sm:inline-flex">How It Works</Button>
          </NavLink>
          <NavLink href="/analyze">
            <Button className="hidden sm:inline-flex">Analyze Resume</Button>
          </NavLink>
          <ThemeToggle />
        </div>
      </div>
    </motion.nav>
  )
}

