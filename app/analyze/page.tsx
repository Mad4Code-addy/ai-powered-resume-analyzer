"use client"

import { Navigation } from "@/components/shared/Navigation"
import { Footer } from "@/components/shared/Footer"
import { UploadForm } from "@/components/upload/UploadForm"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import InteractiveGridBackground from "@/components/ui/interactive-grid-background"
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

export default function AnalyzePage() {
  const isMobile = useIsMobile()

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
      gridColor="transparent"
      darkGridColor="transparent"
      className="min-h-screen"
    >
      <Navigation />
      <main className="min-h-screen pt-20 pb-20 px-4">
        <div className="container mx-auto max-w-4xl py-12">
          <Card className="mb-8 backdrop-blur-xl bg-white/50 dark:bg-black/50 border border-white/30 dark:border-white/20 shadow-lg hover:shadow-xl transition-all">
            <CardHeader className="text-center">
              <CardTitle className="text-4xl mb-4">Analyze Your Resume</CardTitle>
              <CardDescription className="text-lg">
                Upload your resume and get comprehensive AI-powered feedback
              </CardDescription>
            </CardHeader>
          </Card>
          <UploadForm />
        </div>
      </main>
      <Footer />
    </InteractiveGridBackground>
  )
}
