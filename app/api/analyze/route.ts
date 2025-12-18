import { NextRequest, NextResponse } from "next/server"
import { analyzeResume } from "@/lib/gemini"
import { analyzeJobMatch } from "@/lib/gemini"

// Increase timeout for API route (Vercel/Netlify)
export const maxDuration = 60; // 60 seconds

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { resumeText, jobTitle, industry, yearsOfExperience, additionalContext, jobDescription } = body

    if (!resumeText || typeof resumeText !== "string" || resumeText.trim().length === 0) {
      return NextResponse.json(
        { error: "Resume text is required" },
        { status: 400 }
      )
    }

    // Limit resume text length to prevent excessive API usage
    if (resumeText.length > 50000) {
      return NextResponse.json(
        { error: "Resume text is too long. Please limit to 50,000 characters." },
        { status: 400 }
      )
    }

    try {
      const analysis = await analyzeResume({
        resumeText: resumeText.trim(),
        jobTitle: jobTitle?.trim(),
        industry: industry?.trim(),
        yearsOfExperience: yearsOfExperience?.trim(),
        additionalContext: additionalContext?.trim(),
        jobDescription: jobDescription?.trim(),
      })

      // If job description is provided, also perform job matching analysis
      let jobMatchAnalysis = null
      if (jobDescription && jobDescription.trim().length > 0) {
        try {
          const matchResult = await analyzeJobMatch({
            resumeText: resumeText.trim(),
            jobDescription: jobDescription.trim(),
            resumeMetadata: {
              jobTitle: jobTitle?.trim(),
              industry: industry?.trim(),
              yearsOfExperience: yearsOfExperience?.trim(),
            },
          })
          jobMatchAnalysis = matchResult
        } catch (matchError) {
          console.error("Job match analysis error:", matchError)
          // Log error but continue without job match - don't fail the entire request
          // The main analysis is more important
        }
      }

      return NextResponse.json({
        success: true,
        ...analysis,
        jobMatchAnalysis,
        timestamp: new Date().toISOString(),
      })
    } catch (analysisError) {
      console.error("Analysis error:", analysisError)
      
      // Provide more specific error messages
      const errorMessage = analysisError instanceof Error 
        ? analysisError.message 
        : "Failed to analyze resume. Please try again."
      
      // Check if it's an API key configuration error
      if (errorMessage.includes('GEMINI_API_KEY') && errorMessage.includes('not configured')) {
        return NextResponse.json(
          { 
            error: "API key not configured. Please set your GEMINI_API_KEY in the .env.local file.",
            details: "The Gemini API key is missing or empty."
          },
          { status: 500 }
        )
      }

      // Check if it's a model availability error
      if (errorMessage.includes('All Gemini models failed') || errorMessage.includes('404') || errorMessage.includes('not found')) {
        return NextResponse.json(
          { 
            error: "Unable to connect to AI service. Please check your API key and ensure Gemini API is enabled in your Google Cloud project.",
            details: errorMessage.substring(0, 500) // Show first 500 chars of error for debugging
          },
          { status: 500 }
        )
      }

      // For other errors, show the actual error message
      return NextResponse.json(
        { 
          error: errorMessage.length > 200 ? errorMessage.substring(0, 200) + "..." : errorMessage,
          details: process.env.NODE_ENV === 'development' ? (analysisError instanceof Error ? analysisError.stack : undefined) : undefined
        },
        { status: 500 }
      )
    }
  } catch (error) {
    console.error("Analyze route error:", error)
    return NextResponse.json(
      { error: "An error occurred while processing your request" },
      { status: 500 }
    )
  }
}

