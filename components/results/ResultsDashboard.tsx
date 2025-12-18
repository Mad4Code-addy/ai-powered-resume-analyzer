"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScoreCircle } from "./ScoreCircle"
import { RecommendationCard } from "./RecommendationCard"
import { AnalysisSection } from "./AnalysisSection"
import {
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Target,
  Hash,
  Award,
  Lightbulb,
  TrendingDown,
  Users,
  Edit,
  Copy,
  Download,
  ArrowRight,
  ArrowDown,
  XCircle,
  Info,
  Star,
} from "lucide-react"
import { NavLink } from "@/components/ui/nav-link"
import type { ResumeAnalysis, JobMatchAnalysis } from "@/types"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { getScoreColor } from "@/lib/utils"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

interface ResultsDashboardProps {
  analysis: ResumeAnalysis
}

export function ResultsDashboard({ analysis }: ResultsDashboardProps) {
  const categoryData = [
    { name: "Content", score: analysis.categoryScores.content },
    { name: "Formatting", score: analysis.categoryScores.formatting },
    { name: "Keywords", score: analysis.categoryScores.keywords },
    { name: "ATS", score: analysis.categoryScores.atsCompatibility },
    { name: "Grammar", score: analysis.categoryScores.grammar },
  ]

  const highPriorityRecs = analysis.recommendations.filter((r) => r.priority === "high")
  const mediumPriorityRecs = analysis.recommendations.filter((r) => r.priority === "medium")
  const lowPriorityRecs = analysis.recommendations.filter((r) => r.priority === "low")

  const jobMatchData = analysis.jobMatchAnalysis

  return (
    <div className="space-y-8">
      {/* Job Match Section - Show only if job description was provided */}
      {jobMatchData && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="border-2 border-accent/50 bg-gradient-to-br from-accent/5 to-transparent backdrop-blur-xl bg-white/50 dark:bg-black/50 border border-white/30 dark:border-white/20 shadow-lg hover:shadow-xl transition-all">
            <CardHeader>
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-accent/10">
                    <Target className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl">Job Match Analysis</CardTitle>
                    <CardDescription>
                      How well your resume matches the target position
                    </CardDescription>
                  </div>
                </div>
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  {jobMatchData.matchGrade}
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Match Score Circle */}
              <div className="flex items-center justify-center py-8">
                <div className="relative">
                  <ScoreCircle score={jobMatchData.matchScore} size={200} />
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="text-center">
                      <div className="text-5xl font-bold">{jobMatchData.matchScore}%</div>
                      <div className="text-sm text-muted-foreground mt-1">Job Match</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Summary */}
              <Alert className="border-accent/50 bg-accent/5">
                <Info className="h-4 w-4" />
                <AlertDescription className="text-base">{jobMatchData.summary}</AlertDescription>
              </Alert>

              {/* Section Scores */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {Object.entries(jobMatchData.sectionScores).map(([section, score]) => (
                  <Card
                    key={section}
                    className="text-center backdrop-blur-xl bg-white/50 dark:bg-black/50 border border-white/30 dark:border-white/20 shadow-lg hover:shadow-xl transition-all"
                  >
                    <CardContent className="pt-6">
                      <div className="text-3xl font-bold mb-2">
                        {score}
                        <span className="text-lg text-muted-foreground">/100</span>
                      </div>
                      <div className="text-sm text-muted-foreground capitalize">{section}</div>
                      <Progress value={score} className="mt-2 h-2" />
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Keywords Analysis */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Hash className="h-5 w-5 text-primary" />
                  <h3 className="text-lg font-semibold">Keyword Analysis</h3>
                  <Badge variant="outline">
                    {jobMatchData.keywordAnalysis.matchPercentage}% Match
                  </Badge>
                </div>
                <Tabs defaultValue="matched" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="matched">
                      Matched Keywords
                      <Badge variant="secondary" className="ml-2">
                        {jobMatchData.keywordAnalysis.matchedKeywords.length}
                      </Badge>
                    </TabsTrigger>
                    <TabsTrigger value="missing">
                      Missing Keywords
                      <Badge variant="destructive" className="ml-2">
                        {jobMatchData.keywordAnalysis.missingKeywords.length}
                      </Badge>
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="matched" className="space-y-2 mt-4">
                    <div className="flex flex-wrap gap-2">
                      {jobMatchData.keywordAnalysis.matchedKeywords.map((kw, idx) => (
                        <Badge
                          key={idx}
                          variant="outline"
                          className="border-success text-success"
                        >
                          <CheckCircle2 className="mr-1 h-3 w-3" />
                          {kw.keyword}
                          {kw.importance === "high" && (
                            <Star className="ml-1 h-3 w-3 fill-current" />
                          )}
                        </Badge>
                      ))}
                    </div>
                  </TabsContent>
                  <TabsContent value="missing" className="space-y-3 mt-4">
                    {jobMatchData.keywordAnalysis.missingKeywords.map((kw, idx) => (
                      <Card
                        key={idx}
                        className="border-warning/50 backdrop-blur-xl bg-white/50 dark:bg-black/50 border border-white/30 dark:border-white/20 shadow-lg hover:shadow-xl transition-all"
                      >
                        <CardContent className="pt-4">
                          <div className="flex items-start justify-between">
                            <div className="space-y-1 flex-1">
                              <div className="flex items-center gap-2">
                                <Badge variant="outline" className="border-warning text-warning">
                                  {kw.keyword}
                                </Badge>
                                <Badge variant="secondary" className="text-xs">
                                  {kw.importance} priority
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">{kw.suggestion}</p>
                            </div>
                            <AlertTriangle className="h-5 w-5 text-warning flex-shrink-0 ml-2" />
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </TabsContent>
                </Tabs>
              </div>

              {/* Skills Gap Analysis */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-primary" />
                  <h3 className="text-lg font-semibold">Skills Gap Analysis</h3>
                  <Badge variant="outline">
                    {jobMatchData.skillsGapAnalysis.skillsMatchPercentage}% Coverage
                  </Badge>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  {/* Matched Skills */}
                  <Card className="border-success/50 backdrop-blur-xl bg-white/50 dark:bg-black/50 border border-white/30 dark:border-white/20 shadow-lg hover:shadow-xl transition-all">
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-success" />
                        Skills You Have
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {jobMatchData.skillsGapAnalysis.matchedSkills.map((skill, idx) => (
                          <Badge key={idx} variant="outline" className="border-success">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Missing Skills */}
                  <Card className="border-destructive/50 backdrop-blur-xl bg-white/50 dark:bg-black/50 border border-white/30 dark:border-white/20 shadow-lg hover:shadow-xl transition-all">
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <XCircle className="h-4 w-4 text-destructive" />
                        Skills You Need
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {jobMatchData.skillsGapAnalysis.missingCriticalSkills.length > 0 && (
                        <div>
                          <div className="text-sm font-medium mb-2">Critical:</div>
                          <div className="flex flex-wrap gap-2">
                            {jobMatchData.skillsGapAnalysis.missingCriticalSkills.map(
                              (skill, idx) => (
                                <Badge key={idx} variant="destructive">
                                  {skill}
                                </Badge>
                              )
                            )}
                          </div>
                        </div>
                      )}
                      {jobMatchData.skillsGapAnalysis.missingPreferredSkills.length > 0 && (
                        <div>
                          <div className="text-sm font-medium mb-2">Preferred:</div>
                          <div className="flex flex-wrap gap-2">
                            {jobMatchData.skillsGapAnalysis.missingPreferredSkills.map(
                              (skill, idx) => (
                                <Badge
                                  key={idx}
                                  variant="outline"
                                  className="border-warning text-warning"
                                >
                                  {skill}
                                </Badge>
                              )
                            )}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Tailored Recommendations */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-primary" />
                  <h3 className="text-lg font-semibold">Tailored Recommendations</h3>
                </div>
                <div className="space-y-3">
                  {jobMatchData.tailoredRecommendations
                    .sort((a, b) => {
                      const priorityOrder = { critical: 0, high: 1, medium: 2, low: 3 }
                      return (
                        (priorityOrder[a.priority as keyof typeof priorityOrder] || 3) -
                        (priorityOrder[b.priority as keyof typeof priorityOrder] || 3)
                      )
                    })
                    .map((rec, idx) => (
                      <Card
                        key={idx}
                        className={`border-l-4 backdrop-blur-xl bg-white/50 dark:bg-black/50 border border-white/30 dark:border-white/20 shadow-lg hover:shadow-xl transition-all ${
                          rec.priority === "critical"
                            ? "border-l-destructive"
                            : rec.priority === "high"
                            ? "border-l-warning"
                            : "border-l-accent"
                        }`}
                      >
                        <CardContent className="pt-4">
                          <div className="space-y-2">
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <Badge
                                  variant={
                                    rec.priority === "critical" ? "destructive" : "secondary"
                                  }
                                >
                                  {rec.priority}
                                </Badge>
                                <Badge variant="outline">{rec.category}</Badge>
                              </div>
                              <span className="text-xs text-accent font-medium">{rec.impact}</span>
                            </div>

                            <div>
                              <div className="font-medium text-sm mb-1">Issue:</div>
                              <p className="text-sm text-muted-foreground">{rec.issue}</p>
                            </div>

                            <div>
                              <div className="font-medium text-sm mb-1 flex items-center gap-1">
                                <ArrowRight className="h-3 w-3" />
                                Action:
                              </div>
                              <p className="text-sm">{rec.action}</p>
                            </div>

                            {rec.example && (
                              <div className="mt-2 p-3 bg-muted rounded-md">
                                <div className="text-xs font-medium mb-1">Example:</div>
                                <p className="text-xs font-mono">{rec.example}</p>
                              </div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              </div>

              {/* Optimization Priority List */}
              <Card className="bg-gradient-to-br from-accent/10 to-transparent border-accent/50 backdrop-blur-xl bg-white/50 dark:bg-black/50 border border-white/30 dark:border-white/20 shadow-lg hover:shadow-xl transition-all">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Optimization Priority
                  </CardTitle>
                  <CardDescription>Follow these steps in order for maximum impact</CardDescription>
                </CardHeader>
                <CardContent>
                  <ol className="space-y-3">
                    {jobMatchData.optimizationPriority.map((item, idx) => (
                      <li key={idx} className="flex gap-3">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center font-bold text-accent">
                          {idx + 1}
                        </div>
                        <p className="flex-1 pt-1">{item.replace(/^\d+\.\s*/, "")}</p>
                      </li>
                    ))}
                  </ol>
                </CardContent>
              </Card>

              {/* Competitive Analysis */}
              {jobMatchData.competitiveAnalysis && (
                <Card className="backdrop-blur-xl bg-white/50 dark:bg-black/50 border border-white/30 dark:border-white/20 shadow-lg hover:shadow-xl transition-all">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      Competitive Standing
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="text-center p-4 bg-muted rounded-lg">
                        <div className="text-2xl font-bold">
                          {jobMatchData.competitiveAnalysis.estimatedApplicants}
                        </div>
                        <div className="text-sm text-muted-foreground">Estimated Applicants</div>
                      </div>
                      <div className="text-center p-4 bg-accent/10 rounded-lg">
                        <div className="text-2xl font-bold text-accent">
                          {jobMatchData.competitiveAnalysis.yourRanking}
                        </div>
                        <div className="text-sm text-muted-foreground">Your Ranking</div>
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <div className="font-medium mb-2 flex items-center gap-2">
                          <TrendingUp className="h-4 w-4 text-success" />
                          Your Strengths
                        </div>
                        <ul className="space-y-1">
                          {jobMatchData.competitiveAnalysis.strengthsVsCompetition.map(
                            (strength, idx) => (
                              <li key={idx} className="text-sm flex items-start gap-2">
                                <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                                <span>{strength}</span>
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                      <div>
                        <div className="font-medium mb-2 flex items-center gap-2">
                          <TrendingDown className="h-4 w-4 text-warning" />
                          Areas to Improve
                        </div>
                        <ul className="space-y-1">
                          {jobMatchData.competitiveAnalysis.weaknessesVsCompetition.map(
                            (weakness, idx) => (
                              <li key={idx} className="text-sm flex items-start gap-2">
                                <AlertTriangle className="h-4 w-4 text-warning mt-0.5 flex-shrink-0" />
                                <span>{weakness}</span>
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Rewrite Suggestions */}
              {jobMatchData.rewriteSuggestions &&
                jobMatchData.rewriteSuggestions.length > 0 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Edit className="h-5 w-5 text-primary" />
                      <h3 className="text-lg font-semibold">Specific Rewrite Suggestions</h3>
                    </div>
                    <div className="space-y-4">
                      {jobMatchData.rewriteSuggestions.map((suggestion, idx) => (
                        <Card
                          key={idx}
                          className="backdrop-blur-xl bg-white/50 dark:bg-black/50 border border-white/30 dark:border-white/20 shadow-lg hover:shadow-xl transition-all"
                        >
                          <CardContent className="pt-4 space-y-3">
                            <Badge variant="outline">{suggestion.section}</Badge>

                            <div className="grid gap-3">
                              <div>
                                <div className="text-xs font-medium text-muted-foreground mb-1">
                                  Original:
                                </div>
                                <div className="p-3 bg-destructive/10 rounded border-l-2 border-destructive">
                                  <p className="text-sm">{suggestion.original}</p>
                                </div>
                              </div>
                              <div className="flex items-center justify-center">
                                <ArrowDown className="h-5 w-5 text-muted-foreground" />
                              </div>
                              <div>
                                <div className="text-xs font-medium text-muted-foreground mb-1">
                                  Improved:
                                </div>
                                <div className="p-3 bg-success/10 rounded border-l-2 border-success">
                                  <p className="text-sm font-medium">{suggestion.improved}</p>
                                </div>
                              </div>
                            </div>

                            <Alert>
                              <Info className="h-4 w-4" />
                              <AlertDescription className="text-xs">
                                <strong>Why this is better:</strong> {suggestion.reason}
                              </AlertDescription>
                            </Alert>

                            <Button
                              variant="outline"
                              size="sm"
                              className="w-full"
                              onClick={() => {
                                navigator.clipboard.writeText(suggestion.improved)
                              }}
                            >
                              <Copy className="mr-2 h-4 w-4" />
                              Copy Improved Version
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 pt-4">
                <Button size="lg" className="flex-1" onClick={() => window.print()}>
                  <Download className="mr-2 h-5 w-5" />
                  Download Job Match Report
                </Button>
                <NavLink href="/analyze" className="flex-1">
                  <Button size="lg" variant="outline" className="w-full">
                    <Edit className="mr-2 h-5 w-5" />
                    Optimize Resume for This Job
                  </Button>
                </NavLink>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
      {/* Overall Score Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Card className="text-center backdrop-blur-xl bg-white/50 dark:bg-black/50 border border-white/30 dark:border-white/20 shadow-lg hover:shadow-xl transition-all">
          <CardHeader>
            <CardTitle className="text-3xl">Overall Score</CardTitle>
            <CardDescription>{analysis.summary}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center py-8">
            <ScoreCircle score={analysis.overallScore} showGrade />
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Content Quality</span>
                  <span className={`font-semibold ${getScoreColor(analysis.categoryScores.content)}`}>
                    {analysis.categoryScores.content}
                  </span>
                </div>
                <Progress value={analysis.categoryScores.content} />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Formatting & Structure</span>
                  <span className={`font-semibold ${getScoreColor(analysis.categoryScores.formatting)}`}>
                    {analysis.categoryScores.formatting}
                  </span>
                </div>
                <Progress value={analysis.categoryScores.formatting} />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Keyword Optimization</span>
                  <span className={`font-semibold ${getScoreColor(analysis.categoryScores.keywords)}`}>
                    {analysis.categoryScores.keywords}
                  </span>
                </div>
                <Progress value={analysis.categoryScores.keywords} />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">ATS Compatibility</span>
                  <span className={`font-semibold ${getScoreColor(analysis.categoryScores.atsCompatibility)}`}>
                    {analysis.categoryScores.atsCompatibility}
                  </span>
                </div>
                <Progress value={analysis.categoryScores.atsCompatibility} />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Strengths and Weaknesses */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="h-full backdrop-blur-xl bg-success/10 dark:bg-success/5 border border-success/30 dark:border-success/20 shadow-lg hover:shadow-xl transition-all">
            <CardHeader>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-success" />
                <CardTitle>Strengths</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {analysis.strengths.map((strength, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-start gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{strength}</span>
                  </motion.li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="h-full backdrop-blur-xl bg-warning/10 dark:bg-warning/5 border border-warning/30 dark:border-warning/20 shadow-lg hover:shadow-xl transition-all">
            <CardHeader>
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-warning" />
                <CardTitle>Areas for Improvement</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {analysis.weaknesses.map((weakness, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-start gap-2"
                  >
                    <AlertTriangle className="w-4 h-4 text-warning mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{weakness}</span>
                  </motion.li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Category Scores Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card className="backdrop-blur-xl bg-white/50 dark:bg-black/50 border border-white/30 dark:border-white/20 shadow-lg hover:shadow-xl transition-all">
          <CardHeader>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              <CardTitle>Category Breakdown</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="score" fill="hsl(var(--accent))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>

      {/* Recommendations */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card className="backdrop-blur-xl bg-white/50 dark:bg-black/50 border border-white/30 dark:border-white/20 shadow-lg hover:shadow-xl transition-all">
          <CardHeader>
            <CardTitle>Detailed Recommendations</CardTitle>
            <CardDescription>
              Prioritized suggestions to improve your resume
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="high" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="high">
                  High Priority ({highPriorityRecs.length})
                </TabsTrigger>
                <TabsTrigger value="medium">
                  Medium Priority ({mediumPriorityRecs.length})
                </TabsTrigger>
                <TabsTrigger value="low">
                  Low Priority ({lowPriorityRecs.length})
                </TabsTrigger>
              </TabsList>
              <TabsContent value="high" className="space-y-4 mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {highPriorityRecs.map((rec, index) => (
                    <RecommendationCard
                      key={index}
                      recommendation={rec}
                      index={index}
                    />
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="medium" className="space-y-4 mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {mediumPriorityRecs.map((rec, index) => (
                    <RecommendationCard
                      key={index}
                      recommendation={rec}
                      index={index}
                    />
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="low" className="space-y-4 mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {lowPriorityRecs.map((rec, index) => (
                    <RecommendationCard
                      key={index}
                      recommendation={rec}
                      index={index}
                    />
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </motion.div>

      {/* Industry Insights */}
      {analysis.industryInsights && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <AnalysisSection title="Industry Insights" defaultOpen={true}>
            <p className="text-sm leading-relaxed">{analysis.industryInsights}</p>
          </AnalysisSection>
        </motion.div>
      )}

      {/* Keyword Analysis */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <AnalysisSection title="Keyword Analysis" defaultOpen={false}>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2 text-sm">Present Keywords</h4>
              <div className="flex flex-wrap gap-2">
                {analysis.keywordAnalysis.present.map((keyword, index) => (
                  <Badge key={index} variant="success">
                    {keyword}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-sm">Missing Keywords</h4>
              <div className="flex flex-wrap gap-2">
                {analysis.keywordAnalysis.missing.map((keyword, index) => (
                  <Badge key={index} variant="outline">
                    {keyword}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </AnalysisSection>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="flex flex-col sm:flex-row gap-4 justify-center pt-8"
      >
        <NavLink href="/analyze" className="flex-1 sm:flex-none">
          <Button variant="outline" className="w-full sm:w-auto">
            Analyze Another Resume
          </Button>
        </NavLink>
        <Button
          variant="outline"
          onClick={() => window.print()}
          className="flex-1 sm:flex-none"
        >
          Download Report
        </Button>
      </motion.div>
    </div>
  )
}

