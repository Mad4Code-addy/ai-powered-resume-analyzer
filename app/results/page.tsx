"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Navigation } from "@/components/shared/Navigation"
import { Footer } from "@/components/shared/Footer"
import { ResultsDashboard } from "@/components/results/ResultsDashboard"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertCircle, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { NavLink } from "@/components/ui/nav-link"
import InteractiveGridBackground from "@/components/ui/interactive-grid-background"
import type { ResumeAnalysis } from "@/types"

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

export default function ResultsPage() {
  const router = useRouter()
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null)
  const [error, setError] = useState<string | null>(null)
  const isMobile = useIsMobile()

  useEffect(() => {
    const stored = sessionStorage.getItem("resumeAnalysis")
    if (stored) {
      try {
        setAnalysis(JSON.parse(stored))
      } catch (e) {
        setError("Failed to load analysis results")
      }
    } else {
      setError("No analysis results found. Please upload a resume first.")
    }
  }, [])

  if (error) {
    return (
      <InteractiveGridBackground
        gridSize={isMobile ? 80 : 60}
        trailLength={isMobile ? 2 : 4}
        glow={true}
        glowRadius={isMobile ? 15 : 20}
        idleSpeed={0.1}
        idleRandomCount={isMobile ? 1 : 2}
        showFade={true}
        fadeIntensity={20}
        effectColor="rgba(59, 130, 246, 0.25)"
        darkEffectColor="rgba(96, 165, 250, 0.35)"
        className="min-h-screen"
      >
        <Navigation />
        <main className="min-h-screen pt-20 pb-20 px-4">
          <div className="container mx-auto max-w-4xl py-12">
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
            <div className="mt-4">
              <NavLink href="/analyze">
                <Button>Upload Resume</Button>
              </NavLink>
            </div>
          </div>
        </main>
        <Footer />
      </InteractiveGridBackground>
    )
  }

  if (!analysis) {
    return (
      <InteractiveGridBackground
        gridSize={isMobile ? 80 : 60}
        trailLength={isMobile ? 2 : 4}
        glow={true}
        glowRadius={isMobile ? 15 : 20}
        idleSpeed={0.1}
        idleRandomCount={isMobile ? 1 : 2}
        showFade={true}
        fadeIntensity={20}
        effectColor="rgba(59, 130, 246, 0.25)"
        darkEffectColor="rgba(96, 165, 250, 0.35)"
        className="min-h-screen"
      >
        <Navigation />
        <main className="min-h-screen pt-20 pb-20 px-4">
          <div className="container mx-auto max-w-4xl py-12">
            <div className="flex flex-col items-center justify-center space-y-4 py-20">
              <div className="relative">
                <div className="h-16 w-16 rounded-full border-t-4 border-b-4 border-accent animate-spin" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <Loader2 className="h-6 w-6 text-accent animate-pulse" />
                </div>
              </div>
              <p className="text-lg font-medium text-muted-foreground">
                Loading your results...
              </p>
            </div>
          </div>
        </main>
        <Footer />
      </InteractiveGridBackground>
    )
  }

  return (
    <InteractiveGridBackground
      gridSize={isMobile ? 75 : 55}
      trailLength={isMobile ? 3 : 6}
      glow={true}
      glowRadius={isMobile ? 20 : 30}
      idleSpeed={0.12}
      idleRandomCount={isMobile ? 2 : 4}
      showFade={true}
      fadeIntensity={18}
      effectColor="rgba(34, 197, 94, 0.3)"
      darkEffectColor="rgba(74, 222, 128, 0.4)"
      className="min-h-screen"
    >
      <Navigation />
      <main className="min-h-screen pt-20 pb-20 px-4">
        <div className="container mx-auto max-w-6xl py-12">
          <ResultsDashboard analysis={analysis} />
        </div>
      </main>
      <Footer />
    </InteractiveGridBackground>
  )
}
