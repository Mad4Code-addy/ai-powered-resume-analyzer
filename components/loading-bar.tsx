"use client"

import { useEffect } from "react"
import { usePathname, useSearchParams } from "next/navigation"
import NProgress from "nprogress"

export function LoadingBar() {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    NProgress.configure({
      showSpinner: false,
      speed: 400,
      minimum: 0.1,
      easing: "ease",
      trickleSpeed: 200,
    })
  }, [])

  useEffect(() => {
    // Complete progress when route changes
    NProgress.done()
  }, [pathname, searchParams])

  return null
}
