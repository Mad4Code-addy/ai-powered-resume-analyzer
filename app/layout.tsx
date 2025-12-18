import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"
import { ThemeProvider } from "@/components/theme/theme-provider"
import { LoadingBar } from "@/components/loading-bar"
import { Suspense } from "react"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "SkillScan AI - AI-Powered Resume Analyzer",
  description: "Transform your resume with AI-powered analysis. Get instant feedback, scores, and actionable recommendations to land your dream job.",
  keywords: ["resume analyzer", "AI resume", "resume feedback", "ATS optimization", "resume builder"],
  authors: [{ name: "SkillScan AI" }],
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  openGraph: {
    title: "SkillScan AI - AI-Powered Resume Analyzer",
    description: "Transform your resume with AI-powered analysis. Get instant feedback, scores, and actionable recommendations.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SkillScan AI - AI-Powered Resume Analyzer",
    description: "Transform your resume with AI-powered analysis.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          <Suspense fallback={null}>
            <LoadingBar />
          </Suspense>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}

