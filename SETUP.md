# Setup Guide

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   Create a `.env.local` file in the root directory:
   ```env
   GEMINI_API_KEY=your_api_key_here
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```
   
   **Note:** If you don't have an API key, the app will use mock data for demo purposes.

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Testing Without API Key

The application includes a mock analysis mode that works without a Gemini API key. When no valid API key is provided, it will:
- Generate realistic sample analysis results
- Simulate a 2-second API delay
- Provide full functionality for testing and demonstration

## Project Structure

```
ai-resume-analyzer/
├── app/
│   ├── api/
│   │   ├── analyze/route.ts      # Resume analysis API endpoint
│   │   └── upload/route.ts       # File upload and parsing endpoint
│   ├── analyze/page.tsx          # Upload page
│   ├── results/page.tsx          # Results page
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Landing page
│   └── globals.css               # Global styles
├── components/
│   ├── ui/                       # shadcn/ui components
│   ├── landing/                  # Landing page components
│   ├── upload/                   # Upload page components
│   ├── results/                  # Results page components
│   └── shared/                   # Shared components
├── lib/
│   ├── gemini.ts                 # Gemini API integration
│   ├── file-parser.ts            # PDF/DOCX parsing
│   ├── utils.ts                  # Utility functions
│   └── validations.ts            # Zod schemas
└── types/
    └── index.ts                  # TypeScript types
```

## Features Implemented

✅ **Landing Page**
- Hero section with animated gradient background
- Features section
- How It Works section
- Navigation and footer

✅ **Upload Page**
- Drag-and-drop file upload
- File validation (size, type)
- Optional form fields (job title, industry, etc.)
- Loading states and error handling

✅ **Results Page**
- Overall score with animated circular progress
- Category scores breakdown
- Strengths and weaknesses
- Detailed recommendations with priority levels
- Industry insights
- Keyword analysis
- Visual charts and graphs

✅ **Animations**
- GSAP for background animations
- Framer Motion for component animations
- Anime.js for counter animations

✅ **Production Ready**
- Error handling
- Input validation
- Responsive design
- SEO optimization
- TypeScript types
- Accessible components

## Building for Production

```bash
npm run build
npm start
```

The application is ready to deploy to Vercel, Netlify, or any Node.js hosting platform.

