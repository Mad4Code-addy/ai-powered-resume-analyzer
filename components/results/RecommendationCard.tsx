"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, CheckCircle2, Info } from "lucide-react"
import type { Recommendation } from "@/types"

interface RecommendationCardProps {
  recommendation: Recommendation
  index: number
}

export function RecommendationCard({ recommendation, index }: RecommendationCardProps) {
  const priorityColors = {
    high: "destructive",
    medium: "warning",
    low: "secondary",
  } as const

  const getIcon = () => {
    if (recommendation.priority === "high") {
      return <AlertCircle className="w-5 h-5 text-destructive" />
    }
    if (recommendation.priority === "medium") {
      return <Info className="w-5 h-5 text-warning" />
    }
    return <CheckCircle2 className="w-5 h-5 text-success" />
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="h-full backdrop-blur-xl bg-white/50 dark:bg-black/50 border border-white/30 dark:border-white/20 shadow-lg hover:shadow-xl transition-all">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              {getIcon()}
              <CardTitle className="text-lg">{recommendation.category}</CardTitle>
            </div>
            <Badge variant={priorityColors[recommendation.priority]}>
              {recommendation.priority}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-semibold text-sm text-muted-foreground mb-1">Issue</h4>
            <p className="text-sm">{recommendation.issue}</p>
          </div>
          <div>
            <h4 className="font-semibold text-sm text-muted-foreground mb-1">Suggestion</h4>
            <p className="text-sm">{recommendation.suggestion}</p>
          </div>
          {recommendation.example && (
            <div className="pt-2 border-t">
              <h4 className="font-semibold text-sm text-muted-foreground mb-1">Example</h4>
              <p className="text-sm font-mono bg-muted p-2 rounded text-xs">
                {recommendation.example}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}

