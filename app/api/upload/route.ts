import { NextRequest, NextResponse } from "next/server"
import { extractTextFromFile } from "@/lib/file-parser"
import { MAX_FILE_SIZE, ALLOWED_FILE_TYPES } from "@/lib/validations"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File | null

    if (!file) {
      return NextResponse.json(
        { error: "No file provided" },
        { status: 400 }
      )
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: `File size exceeds maximum of ${MAX_FILE_SIZE / 1024 / 1024}MB` },
        { status: 400 }
      )
    }

    // Validate file type
    const extension = file.name.split(".").pop()?.toLowerCase()
    const allowedExtensions = ["pdf", "docx", "doc", "txt"]
    if (!extension || !allowedExtensions.includes(extension)) {
      return NextResponse.json(
        { error: "Invalid file type. Please upload PDF, DOCX, or TXT" },
        { status: 400 }
      )
    }

    // Extract text from file
    try {
      const text = await extractTextFromFile(file)

      // Clean up text
      const cleanedText = text.replace(/\s+/g, " ").replace(/\n+/g, "\n").trim()

      if (!cleanedText || cleanedText.length < 50) {
        return NextResponse.json(
          { 
            error: "Could not extract sufficient text from file. The file may be empty, corrupted, or contain only images. Please ensure your resume is in text format." 
          },
          { status: 400 }
        )
      }

      return NextResponse.json({ 
        success: true,
        resumeText: cleanedText, 
        text: cleanedText, // Keep for backward compatibility
        fileName: file.name, 
        fileSize: file.size 
      })
    } catch (parseError) {
      console.error("Error parsing file:", parseError)
      return NextResponse.json(
        { error: "Failed to parse file. Please ensure the file is not corrupted." },
        { status: 500 }
      )
    }
  } catch (error) {
    console.error("Upload error:", error)
    return NextResponse.json(
      { error: "An error occurred while processing your file" },
      { status: 500 }
    )
  }
}

