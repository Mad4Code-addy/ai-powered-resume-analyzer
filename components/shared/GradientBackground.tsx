"use client"

import { useEffect, useRef } from "react"
import { useTheme } from "next-themes"
import { gsap } from "gsap"

export function GradientBackground() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { theme, resolvedTheme } = useTheme()
  const isDark = resolvedTheme === "dark"

  useEffect(() => {
    if (!containerRef.current) return

    const circles = containerRef.current.children

    // Create floating animation for gradient orbs
    Array.from(circles).forEach((circle, index) => {
      gsap.to(circle, {
        x: `+=${(Math.random() - 0.5) * 200}`,
        y: `+=${(Math.random() - 0.5) * 200}`,
        duration: 30 + Math.random() * 30,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: index * 2,
      })

      gsap.to(circle, {
        scale: 1 + Math.random() * 0.5,
        duration: 20 + Math.random() * 20,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: index * 1.5,
      })
    })
  }, [])

  // Update colors when theme changes
  useEffect(() => {
    if (!containerRef.current) return

    const circles = containerRef.current.children
    const transitionDuration = 0.3

    Array.from(circles).forEach((circle) => {
      gsap.to(circle, {
        backgroundColor: isDark
          ? "rgba(59, 130, 246, 0.08)" // Darker, muted blue
          : "rgba(59, 130, 246, 0.15)", // Brighter blue
        duration: transitionDuration,
        ease: "power2.out",
      })
    })
  }, [isDark])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 -z-10 overflow-hidden transition-opacity duration-300"
      style={{ opacity: isDark ? 0.2 : 0.3 }}
      aria-hidden="true"
    >
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl transition-colors duration-300"
        style={{
          backgroundColor: isDark
            ? "rgba(59, 130, 246, 0.08)"
            : "rgba(59, 130, 246, 0.15)",
        }}
      />
      <div
        className="absolute top-3/4 right-1/4 w-96 h-96 rounded-full blur-3xl transition-colors duration-300"
        style={{
          backgroundColor: isDark
            ? "rgba(34, 40, 49, 0.15)"
            : "rgba(34, 40, 49, 0.2)",
        }}
      />
      <div
        className="absolute bottom-1/4 left-1/2 w-96 h-96 rounded-full blur-3xl transition-colors duration-300"
        style={{
          backgroundColor: isDark
            ? "rgba(251, 146, 60, 0.06)"
            : "rgba(251, 146, 60, 0.12)",
        }}
      />
    </div>
  )
}

