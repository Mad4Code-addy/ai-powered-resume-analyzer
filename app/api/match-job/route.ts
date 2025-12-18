import { NextRequest, NextResponse } from "next/server"
import { analyzeJobMatch } from "@/lib/gemini"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { resumeText, jobDescription, resumeMetadata } = body

    if (!resumeText || typeof resumeText !== "string" || resumeText.trim().length === 0) {
      return NextResponse.json(
        { error: "Resume text is required" },
        { status: 400 }
      )
    }

    if (!jobDescription || typeof jobDescription !== "string" || jobDescription.trim().length === 0) {
      return NextResponse.json(
        { error: "Job description is required" },
        { status: 400 }
      )
    }

    // Limit text lengths to prevent excessive API usage
    if (resumeText.length > 50000) {
      return NextResponse.json(
        { error: "Resume text is too long. Please limit to 50,000 characters." },
        { status: 400 }
      )
    }

    if (jobDescription.length > 10000) {
      return NextResponse.json(
        { error: "Job description is too long. Please limit to 10,000 characters." },
        { status: 400 }
      )
    }

    try {
      const jobMatchAnalysis = await analyzeJobMatch({
        resumeText: resumeText.trim(),
        jobDescription: jobDescription.trim(),
        resumeMetadata,
      })

      return NextResponse.json({
        success: true,
        jobMatchAnalysis,
      })
    } catch (analysisError) {
      console.error("Job match analysis error:", analysisError)
      return NextResponse.json(
        { error: "Failed to analyze job match. Please try again." },
        { status: 500 }
      )
    }
  } catch (error) {
    console.error("Match job route error:", error)
    return NextResponse.json(
      { error: "An error occurred while processing your request" },
      { status: 500 }
    )
  }
}

