"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { FileUploadZone } from "./FileUploadZone"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { uploadSchema, type UploadSchema } from "@/lib/validations"
import { toast } from "sonner"
import {
  Loader2,
  Briefcase,
  Target,
  Sparkles,
  ArrowRight,
  Download,
  Info,
  CheckCircle2,
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { AnalysisLoader } from "@/components/loading/analysis-loader"
import NProgress from "nprogress"

export function UploadForm() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [jobDescription, setJobDescription] = useState("")
  const [jobUrl, setJobUrl] = useState("")
  const [isFetchingJob, setIsFetchingJob] = useState(false)
  const [extractedJobInfo, setExtractedJobInfo] = useState<{
    title?: string
    company?: string
  } | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Omit<UploadSchema, "file">>({
    resolver: zodResolver(uploadSchema.omit({ file: true })),
  })

  const handleFetchJobDescription = async () => {
    if (!jobUrl) return

    setIsFetchingJob(true)
    const toastId = toast.loading("Fetching job description...")

    try {
      const response = await fetch("/api/fetch-job", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: jobUrl }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || "Failed to fetch job description")
      }

      const { jobInfo } = await response.json()
      setJobDescription(jobInfo.description)
      setExtractedJobInfo({
        title: jobInfo.title,
        company: jobInfo.company,
      })
      toast.success("Job description fetched successfully!", { id: toastId })
    } catch (error) {
      console.error("Error:", error)
      toast.error(
        error instanceof Error ? error.message : "Failed to fetch job description",
        { id: toastId }
      )
    } finally {
      setIsFetchingJob(false)
    }
  }

  const onSubmit = async (data: Omit<UploadSchema, "file">) => {
    if (!selectedFile) {
      toast.error("Please select a resume file")
      return
    }

    setIsSubmitting(true)
    const toastId = toast.loading(
      jobDescription
        ? "Uploading and analyzing your resume with job match..."
        : "Uploading and analyzing your resume..."
    )

    try {
      // Create FormData
      const formData = new FormData()
      formData.append("file", selectedFile)
      if (data.jobTitle) formData.append("jobTitle", data.jobTitle)
      if (data.industry) formData.append("industry", data.industry)
      if (data.yearsOfExperience) formData.append("yearsOfExperience", data.yearsOfExperience)
      if (data.additionalContext) formData.append("additionalContext", data.additionalContext)
      if (jobDescription) formData.append("jobDescription", jobDescription)

      // Upload and parse file
      const uploadResponse = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      })

      if (!uploadResponse.ok) {
        const error = await uploadResponse.json()
        throw new Error(error.error || "Failed to upload file")
      }

      const uploadData = await uploadResponse.json()
      const resumeText = uploadData.resumeText || uploadData.text // Support both formats

      if (!resumeText || resumeText.trim().length < 50) {
        throw new Error(
          "Could not extract enough text from resume. Please ensure the file is not corrupted."
        )
      }

      // Analyze resume
      toast.loading("Analyzing resume with AI... This may take 15-30 seconds", { id: toastId })

      const analyzeResponse = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resumeText: resumeText,
          jobTitle: data.jobTitle,
          industry: data.industry,
          yearsOfExperience: data.yearsOfExperience,
          additionalContext: data.additionalContext,
          jobDescription: jobDescription || undefined,
        }),
      })

      if (!analyzeResponse.ok) {
        const errorData = await analyzeResponse.json()
        const errorMsg = errorData.error || "Failed to analyze resume"
        const errorDetails = errorData.details ? `\n\nDetails: ${errorData.details}` : ""
        throw new Error(errorMsg + errorDetails)
      }

      const analysis = await analyzeResponse.json()

      // Validate analysis structure
      if (!analysis.overallScore || !analysis.categoryScores || !analysis.recommendations) {
        throw new Error("Invalid analysis response. Please try again.")
      }

      // Store results in sessionStorage and navigate
      sessionStorage.setItem("resumeAnalysis", JSON.stringify(analysis))
      if (jobDescription) {
        sessionStorage.setItem("jobDescription", jobDescription)
      }
      toast.success("Resume analyzed successfully!", { id: toastId })
      NProgress.start()
      router.push("/results")
    } catch (error) {
      console.error("Error:", error)
      const errorMessage = error instanceof Error ? error.message : "An error occurred. Please try again."
      
      // Show error with longer duration for API configuration issues
      const isConfigError = errorMessage.includes("API key") || errorMessage.includes("API service")
      toast.error(errorMessage, { 
        id: toastId,
        duration: isConfigError ? 10000 : 5000 // Show config errors longer
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <AnimatePresence>
        {isSubmitting && <AnalysisLoader />}
      </AnimatePresence>
      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-8"
      >
      <Card className="backdrop-blur-xl bg-white/50 dark:bg-black/50 border border-white/30 dark:border-white/20 shadow-lg hover:shadow-xl transition-all">
        <CardHeader>
          <CardTitle>Upload Your Resume</CardTitle>
          <CardDescription>
            Upload your resume file to get started with AI-powered analysis
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FileUploadZone
            file={selectedFile}
            onFileSelect={setSelectedFile}
          />
        </CardContent>
      </Card>

      <Card className="backdrop-blur-xl bg-white/50 dark:bg-black/50 border border-white/30 dark:border-white/20 shadow-lg hover:shadow-xl transition-all">
        <CardHeader>
          <CardTitle>Additional Information (Optional)</CardTitle>
          <CardDescription>
            Provide context to get more targeted recommendations
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="jobTitle">Target Job Title / Role</Label>
            <Input
              id="jobTitle"
              placeholder="e.g., Software Engineer, Product Manager"
              {...register("jobTitle")}
            />
            {errors.jobTitle && (
              <p className="text-sm text-destructive">{errors.jobTitle.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="industry">Industry</Label>
            <Input
              id="industry"
              placeholder="e.g., Technology, Finance, Healthcare"
              {...register("industry")}
            />
            {errors.industry && (
              <p className="text-sm text-destructive">{errors.industry.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="yearsOfExperience">Years of Experience</Label>
            <Input
              id="yearsOfExperience"
              type="number"
              placeholder="e.g., 5"
              {...register("yearsOfExperience")}
            />
            {errors.yearsOfExperience && (
              <p className="text-sm text-destructive">{errors.yearsOfExperience.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="additionalContext">Additional Context</Label>
            <Textarea
              id="additionalContext"
              placeholder="Any additional information that might help with the analysis..."
              rows={4}
              {...register("additionalContext")}
            />
            {errors.additionalContext && (
              <p className="text-sm text-destructive">{errors.additionalContext.message}</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Job Description Section */}
      <Card className="backdrop-blur-xl bg-white/50 dark:bg-black/50 border border-white/30 dark:border-white/20 shadow-lg hover:shadow-xl transition-all">
        <CardHeader>
          <div className="flex items-center gap-2 flex-wrap">
            <Briefcase className="h-5 w-5 text-primary flex-shrink-0" />
            <CardTitle className="flex-1 min-w-0">Target Job (Optional but Recommended)</CardTitle>
            <Badge variant="secondary" className="flex-shrink-0">+30% Better Analysis</Badge>
          </div>
          <CardDescription className="mt-2">
            Paste the job description you're applying for to get tailored recommendations and see
            how well your resume matches.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Tabs defaultValue="paste" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-4">
              <TabsTrigger value="paste" className="w-full">Paste Job Description</TabsTrigger>
              <TabsTrigger value="url" className="w-full">Import from URL</TabsTrigger>
            </TabsList>

            <TabsContent value="paste" className="space-y-4 mt-4">
              <div className="space-y-2">
                <Textarea
                  placeholder="Paste the complete job description here...

Example:
Software Engineer - Full Stack
Company: TechCorp
Requirements:
- 3+ years experience with React, Node.js
- Strong understanding of TypeScript
- Experience with cloud platforms (AWS/Azure)
..."
                  className="min-h-[300px] font-mono text-sm resize-y"
                  value={jobDescription}
                  onChange={(e) => {
                    setJobDescription(e.target.value)
                    if (e.target.value.length === 0) {
                      setExtractedJobInfo(null)
                    }
                  }}
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-sm text-muted-foreground">
                  {jobDescription.length} characters
                </span>
                {jobDescription.length > 0 && (
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => {
                      setJobDescription("")
                      setExtractedJobInfo(null)
                    }}
                    type="button"
                  >
                    Clear
                  </Button>
                )}
              </div>
            </TabsContent>

            <TabsContent value="url" className="space-y-4 mt-4">
              <div className="flex gap-2">
                <Input
                  type="url"
                  placeholder="https://company.com/careers/job-posting"
                  value={jobUrl}
                  onChange={(e) => setJobUrl(e.target.value)}
                  className="flex-1"
                />
                <Button
                  onClick={handleFetchJobDescription}
                  disabled={!jobUrl || isFetchingJob}
                  type="button"
                  className="flex-shrink-0"
                >
                  {isFetchingJob ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Fetching...
                    </>
                  ) : (
                    <>
                      <Download className="mr-2 h-4 w-4" />
                      Fetch
                    </>
                  )}
                </Button>
              </div>

              <Alert>
                <Info className="h-4 w-4" />
                <AlertDescription>
                  We'll attempt to extract the job description from the URL. This works best with
                  major job boards like LinkedIn, Indeed, and company career pages.
                </AlertDescription>
              </Alert>
            </TabsContent>
          </Tabs>

          {/* Auto-extracted Job Details */}
          {extractedJobInfo && (
            <Card className="backdrop-blur-xl bg-white/50 dark:bg-black/50 border-2 border-accent/50 dark:border-accent/30 shadow-lg hover:shadow-xl transition-all mt-4">
              <CardContent className="pt-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Extracted Job Info:</span>
                    <Badge variant="outline" className="bg-accent/10">
                      <CheckCircle2 className="mr-1 h-3 w-3" />
                      Detected
                    </Badge>
                  </div>
                  {extractedJobInfo.title && (
                    <div className="text-sm">
                      <span className="text-muted-foreground">Title:</span>{" "}
                      <span className="font-medium">{extractedJobInfo.title}</span>
                    </div>
                  )}
                  {extractedJobInfo.company && (
                    <div className="text-sm">
                      <span className="text-muted-foreground">Company:</span>{" "}
                      <span className="font-medium">{extractedJobInfo.company}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </CardContent>
      </Card>

      {/* Enhanced Analyze Button */}
      <div className="space-y-4">
        <Button
          type="submit"
          size="lg"
          disabled={!selectedFile || isSubmitting}
          className="w-full"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Analyzing Resume
              {jobDescription && " with Job Match"}...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-5 w-5" />
              Analyze Resume
              {jobDescription && " + Match to Job"}
              <ArrowRight className="ml-2 h-5 w-5" />
            </>
          )}
        </Button>

        {/* Show indicator if job description provided */}
        {jobDescription && !isSubmitting && (
          <Alert className="border-accent bg-accent/5">
            <Target className="h-4 w-4" />
            <AlertDescription>
              <strong>Enhanced Analysis Enabled:</strong> We'll analyze your resume against the
              specific job requirements and provide tailored optimization suggestions.
            </AlertDescription>
          </Alert>
        )}
      </div>
    </motion.form>
    </>
  )
}

