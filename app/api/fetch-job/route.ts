import { NextRequest, NextResponse } from "next/server"
import * as cheerio from "cheerio"

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json()

    if (!url) {
      return NextResponse.json({ error: "URL is required" }, { status: 400 })
    }

    // Fetch the job posting page
    const response = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
      },
    })

    if (!response.ok) {
      throw new Error("Failed to fetch job posting")
    }

    const html = await response.text()
    const $ = cheerio.load(html)

    // Try to extract job info (patterns for common job boards)
    let jobTitle = ""
    let company = ""
    let description = ""

    // LinkedIn patterns
    jobTitle = jobTitle || $("h1.top-card-layout__title").text().trim()
    company = company || $("a.topcard__org-name-link").text().trim()
    description = description || $(".description__text").text().trim()

    // Indeed patterns
    jobTitle = jobTitle || $("h1.jobsearch-JobInfoHeader-title").text().trim()
    company = company || $('[data-company-name="true"]').text().trim()
    description = description || $("#jobDescriptionText").text().trim()

    // Generic fallback - try common selectors
    if (!jobTitle) {
      jobTitle = $("h1").first().text().trim()
    }
    if (!description) {
      // Try to find main content area
      description =
        $("main").text().trim() ||
        $('[role="main"]').text().trim() ||
        $("body").text().trim()
    }

    // Clean up description
    description = description.replace(/\s+/g, " ").replace(/\n+/g, "\n").trim()

    if (!description || description.length < 100) {
      return NextResponse.json(
        {
          error:
            "Could not extract job description from this URL. Please try copying and pasting the text instead.",
        },
        { status: 400 }
      )
    }

    return NextResponse.json({
      success: true,
      jobInfo: {
        title: jobTitle || "Unknown Position",
        company: company || "Unknown Company",
        description: description.substring(0, 10000), // Limit length
        url,
      },
    })
  } catch (error) {
    console.error("Job fetch error:", error)
    return NextResponse.json(
      {
        error:
          "Failed to fetch job posting. Please try copying and pasting the text instead.",
      },
      { status: 500 }
    )
  }
}

