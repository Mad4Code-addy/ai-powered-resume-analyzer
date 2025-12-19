# AI Resume Analyzer collab (saurabh + Aditya)

A production-ready Next.js 14+ application that provides AI-powered resume analysis using Google Gemini API.

## Features

- 🎯 AI-powered resume analysis with detailed scoring
- 📊 Comprehensive feedback with actionable recommendations
- 🎨 Modern, animated UI with Framer Motion, GSAP, and Anime.js
- 📄 Support for PDF, DOCX, and TXT file formats
- 📱 Fully responsive design
- ⚡ Built with Next.js 14 App Router and TypeScript

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env.local` file in the root directory:
```env
GEMINI_API_KEY=your_api_key_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
/app
  /api          # API routes
  /analyze      # Upload page
  /results      # Results page
/components    # React components
/lib           # Utility functions
/types         # TypeScript types
```

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion, GSAP, Anime.js
- **AI**: Google Gemini API
- **Forms**: React Hook Form + Zod

## License



