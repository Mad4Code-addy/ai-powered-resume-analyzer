"use client"

import { Navigation } from "@/components/shared/Navigation"
import { Footer } from "@/components/shared/Footer"
import InteractiveGridBackground from "@/components/ui/interactive-grid-background"
import { Hero } from "@/components/landing/Hero"
import { Features } from "@/components/landing/Features"
import { HowItWorks } from "@/components/landing/HowItWorks"
import { useEffect, useState } from "react"

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  return isMobile
}

export default function HomePage() {
  const isMobile = useIsMobile()

  return (
    <InteractiveGridBackground
      gridSize={isMobile ? 70 : 50}
      trailLength={isMobile ? 3 : 5}
      glow={true}
      glowRadius={isMobile ? 20 : 25}
      idleSpeed={0.15}
      idleRandomCount={isMobile ? 2 : 3}
      showFade={true}
      fadeIntensity={15}
      effectColor="rgba(59, 130, 246, 0.3)"
      darkEffectColor="rgba(96, 165, 250, 0.4)"
      gridColor="transparent"
      darkGridColor="transparent"
      className="min-h-screen"
    >
      <Navigation />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
      </main>
      <Footer />
    </InteractiveGridBackground>
  )
}
