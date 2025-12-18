# Migration from Anthropic Claude to Google Gemini

## Changes Made

### 1. Dependencies
- **Removed:** `@anthropic-ai/sdk`
- **Added:** `@google/generative-ai`

### 2. API Integration
- **File:** `lib/claude.ts` → `lib/gemini.ts`
- Updated to use Google Gemini API (`gemini-1.5-pro` model)
- Same interface and functionality maintained

### 3. Environment Variables
- **Changed:** `ANTHROPIC_API_KEY` → `GEMINI_API_KEY`

### 4. Updated Files
- `package.json` - Updated dependencies
- `lib/gemini.ts` - New Gemini API integration
- `app/api/analyze/route.ts` - Updated import
- `components/landing/Hero.tsx` - Updated text references
- `components/landing/Features.tsx` - Updated text references
- `components/landing/HowItWorks.tsx` - Updated text references
- `README.md` - Updated documentation
- `SETUP.md` - Updated setup instructions

## Setup Instructions

1. **Update your `.env.local` file:**
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

2. **Install the new dependency:**
   ```bash
   npm install
   ```

3. **Get your Gemini API key:**
   - Visit https://makersuite.google.com/app/apikey
   - Create a new API key
   - Add it to your `.env.local` file

## Features

The application maintains all the same features:
- ✅ Mock analysis mode when API key is not provided
- ✅ Same analysis structure and JSON response format
- ✅ Error handling and fallbacks
- ✅ All UI components and animations unchanged

## Notes

- The Gemini API uses the `gemini-1.5-pro` model
- The API response format remains the same, ensuring compatibility with existing code
- Mock mode still works if no API key is provided

