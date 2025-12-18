"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  TrendingUp,
  FileCheck,
  Target,
  Zap,
  Shield,
  BarChart3,
} from "lucide-react"

const features = [
  {
    icon: TrendingUp,
    title: "Comprehensive Scoring",
    description: "Get detailed scores across 5 key categories: content quality, formatting, keywords, ATS compatibility, and grammar.",
  },
  {
    icon: FileCheck,
    title: "ATS Optimization",
    description: "Ensure your resume passes through Applicant Tracking Systems with keyword optimization and formatting checks.",
  },
  {
    icon: Target,
    title: "Industry Insights",
    description: "Receive targeted recommendations based on your target role and industry standards.",
  },
  {
    icon: Zap,
    title: "Instant Analysis",
    description: "Get comprehensive feedback in seconds, not hours. Powered by Gemini AI for accurate, detailed analysis.",
  },
  {
    icon: Shield,
    title: "Privacy First",
    description: "Your resume data is processed securely and never stored. Analyze with complete confidence.",
  },
  {
    icon: BarChart3,
    title: "Actionable Recommendations",
    description: "Get specific, actionable suggestions with before/after examples to improve your resume effectively.",
  },
]

export function Features() {
  return (
    <section id="features" className="relative py-20 px-4 bg-transparent">
      <div className="container mx-auto bg-transparent">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Everything You Need to Improve Your Resume
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our AI analyzes your resume across multiple dimensions to provide
            comprehensive, actionable feedback.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-all backdrop-blur-xl bg-white/50 dark:bg-black/50 border border-white/30 dark:border-white/20 shadow-lg">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-accent" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

