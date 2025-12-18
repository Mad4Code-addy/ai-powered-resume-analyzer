"use client"

import { motion } from "framer-motion"
import { Upload, Sparkles, FileText } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const steps = [
  {
    number: "01",
    icon: Upload,
    title: "Upload Your Resume",
    description: "Simply drag and drop your resume file (PDF, DOCX, or TXT) or browse to upload. Our system supports all common resume formats.",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "AI Analysis",
    description: "Our advanced AI powered by Gemini analyzes your resume across multiple dimensions in seconds, providing comprehensive insights.",
  },
  {
    number: "03",
    icon: FileText,
    title: "Get Results",
    description: "Receive detailed scores, strengths, weaknesses, and actionable recommendations to improve your resume and increase your chances of landing interviews.",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-20 px-4 bg-transparent">
      <div className="container mx-auto bg-transparent">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">How It Works</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Three simple steps to transform your resume
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative"
            >
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-24 left-full w-full h-0.5 bg-border transform translate-x-1/2 z-0" />
              )}
              <Card className="relative z-10 h-full backdrop-blur-xl bg-white/50 dark:bg-black/50 border border-white/30 dark:border-white/20 shadow-lg hover:shadow-xl transition-all">
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                      <step.icon className="w-8 h-8 text-accent" />
                    </div>
                    <span className="text-4xl font-bold text-muted-foreground/20">
                      {step.number}
                    </span>
                  </div>
                  <CardTitle className="text-2xl">{step.title}</CardTitle>
                  <CardDescription className="text-base">
                    {step.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

