import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY || ''
);

export interface AnalysisRequest {
  resumeText: string;
  jobTitle?: string;
  industry?: string;
  yearsOfExperience?: string;
  additionalContext?: string;
  jobDescription?: string;
}

export interface JobMatchRequest {
  resumeText: string;
  jobDescription: string;
  resumeMetadata?: {
    jobTitle?: string;
    industry?: string;
    yearsOfExperience?: string;
  };
}

// Mock analysis for demo purposes when API key is not available
function generateMockAnalysis(request: AnalysisRequest): any {
  const scores = {
    content: Math.floor(Math.random() * 30) + 70,
    formatting: Math.floor(Math.random() * 30) + 70,
    keywords: Math.floor(Math.random() * 30) + 70,
    atsCompatibility: Math.floor(Math.random() * 30) + 70,
    grammar: Math.floor(Math.random() * 30) + 70,
  };

  const overallScore = Math.round(
    Object.values(scores).reduce((a, b) => a + b, 0) / Object.values(scores).length
  );

  return {
    overallScore,
    summary: `This resume shows ${overallScore >= 80 ? 'strong' : overallScore >= 60 ? 'moderate' : 'potential'} potential. ${request.jobTitle ? `For the ${request.jobTitle} role, ` : ''}there are several areas that could be enhanced to better align with industry standards and ATS requirements.`,
    strengths: [
      'Clear work experience structure',
      'Relevant skills highlighted',
      'Professional formatting',
      'Quantifiable achievements present',
    ],
    weaknesses: [
      'Could benefit from more action verbs',
      'Some sections need better keyword optimization',
      'Missing industry-specific terminology',
    ],
    categoryScores: scores,
    recommendations: [
      {
        category: 'content',
        priority: 'high',
        issue: 'Lacks specific metrics and quantifiable achievements',
        suggestion: 'Add specific numbers, percentages, or dollar amounts to quantify your impact',
        example: 'Instead of "Improved sales", use "Increased sales by 25% over 6 months"',
      },
      {
        category: 'keywords',
        priority: 'high',
        issue: 'Missing industry-relevant keywords',
        suggestion: `Incorporate key terms from the ${request.jobTitle || 'target'} job description`,
        example: 'Review job postings and naturally integrate relevant technical terms and skills',
      },
      {
        category: 'formatting',
        priority: 'medium',
        issue: 'Inconsistent date formatting',
        suggestion: 'Use a consistent date format throughout (MM/YYYY recommended)',
      },
    ],
    industryInsights: request.industry
      ? `For the ${request.industry} industry, emphasize technical skills and relevant certifications.`
      : undefined,
    keywordAnalysis: {
      present: ['management', 'leadership', 'communication', 'team'],
      missing: ['project management', 'stakeholder engagement', 'data analysis'],
    },
  };
}

export async function analyzeResume(request: AnalysisRequest) {
  // Check if API key is available
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'your_api_key_here' || apiKey === '') {
    throw new Error('GEMINI_API_KEY is not configured. Please set your Gemini API key in the .env.local file.');
  }

  // Basic validation - Gemini API keys typically start with certain prefixes
  // This is just a sanity check, not a guarantee
  if (apiKey.length < 20) {
    throw new Error('GEMINI_API_KEY appears to be invalid. Please check your API key in the .env.local file.');
  }

  const systemPrompt = `You are an expert resume analyzer and career coach with deep knowledge of ATS systems, hiring practices, and resume best practices across all industries.

Analyze the provided resume comprehensively and return your analysis in the following JSON structure. Be specific, actionable, and honest in your assessment.

REQUIRED JSON STRUCTURE:

{
  "overallScore": <number 0-100>,
  "summary": "<2-3 sentence overall assessment>",
  "strengths": [
    "<specific strength 1>",
    "<specific strength 2>",
    ...at least 3-5 strengths
  ],
  "weaknesses": [
    "<specific weakness 1>",
    "<specific weakness 2>",
    ...at least 3-5 weaknesses
  ],
  "categoryScores": {
    "content": <0-100>,
    "formatting": <0-100>,
    "keywords": <0-100>,
    "atsCompatibility": <0-100>,
    "grammar": <0-100>
  },
  "recommendations": [
    {
      "category": "<content/formatting/keywords/ats/grammar>",
      "priority": "<high/medium/low>",
      "issue": "<what's wrong>",
      "suggestion": "<how to fix it>",
      "example": "<optional before/after example>"
    },
    ...at least 10-15 recommendations
  ],
  "industryInsights": "<Insights based on target industry/role if provided>",
  "keywordAnalysis": {
    "present": ["<keyword1>", "<keyword2>", ...],
    "missing": ["<keyword3>", "<keyword4>", ...]
  }
}`;

  let userPrompt = `Analyze this resume and provide detailed feedback:\n\n${request.resumeText.substring(0, 50000)}${request.resumeText.length > 50000 ? '\n\n... (resume truncated due to length)' : ''}`;

  // Add context if provided
  if (request.jobTitle || request.industry || request.yearsOfExperience || request.additionalContext) {
    userPrompt += `\n\nAdditional Context:\n`;
    if (request.jobTitle) userPrompt += `Target Role: ${request.jobTitle}\n`;
    if (request.industry) userPrompt += `Industry: ${request.industry}\n`;
    if (request.yearsOfExperience) userPrompt += `Years of Experience: ${request.yearsOfExperience}\n`;
    if (request.additionalContext) userPrompt += `Additional Context: ${request.additionalContext}\n`;
  }

  // Add job description analysis if provided
  if (request.jobDescription && request.jobDescription.trim().length > 0) {
    userPrompt += `\n\nALSO perform a job match analysis against this job description:\n\n${request.jobDescription.substring(0, 10000)}${request.jobDescription.length > 10000 ? '\n\n... (job description truncated)' : ''}\n\nInclude additional field "jobMatch" in your response with match score, matched/missing keywords, and tailored recommendations.`;
  }

  userPrompt += `\n\nIMPORTANT: Respond with ONLY valid JSON. No markdown, no explanations, no code blocks. Just the raw JSON object.`;

  try {
    // Try multiple model names in order of preference
    // Try different naming formats as API may vary by region/key
    const modelNames = [
      'gemini-2.5-flash',
      'gemini-3-flash-preview',
      'gemini-2.5-flash-lite',
      'gemini-3-pro-preview',
      'gemini-1.5-flash-latest',
      'gemini-1.5-pro-latest', 
      'gemini-1.5-flash',
      'gemini-1.5-pro',
      'gemini-pro',
      'models/gemini-1.5-flash',
      'models/gemini-1.5-pro',
    ];
    let lastError: Error | null = null;

    for (const modelName of modelNames) {
      try {
        // Clean model name (remove 'models/' prefix if SDK adds it)
        const cleanModelName = modelName.replace(/^models\//, '');
        const model = genAI.getGenerativeModel({ model: cleanModelName });
        const result = await model.generateContent(`${systemPrompt}\n\n${userPrompt}`);
        const response = await result.response;
        const text = response.text();

        // Remove markdown code blocks if present
        let cleanJson = text.trim();
        cleanJson = cleanJson.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
        
        // Extract JSON from response (handle cases where Gemini adds explanatory text)
        const jsonMatch = cleanJson.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
          throw new Error('Failed to extract JSON from AI response');
        }
        
        cleanJson = jsonMatch[0];

        const analysis = JSON.parse(cleanJson);

        // Validate required fields
        if (!analysis.overallScore || typeof analysis.overallScore !== 'number') {
          throw new Error('Invalid analysis structure: missing or invalid overallScore');
        }
        if (!analysis.categoryScores || typeof analysis.categoryScores !== 'object') {
          throw new Error('Invalid analysis structure: missing categoryScores');
        }
        if (!Array.isArray(analysis.recommendations)) {
          throw new Error('Invalid analysis structure: missing recommendations array');
        }

        // Success - return the analysis
        return analysis;
      } catch (modelError: any) {
        // Check for model not found errors (404, not found, not supported)
        const errorMessage = modelError?.message || modelError?.toString() || '';
        const isModelNotFound = 
          errorMessage.includes('404') || 
          errorMessage.includes('not found') ||
          errorMessage.includes('not supported') ||
          errorMessage.includes('is not found for API version') ||
          (modelError?.status === 404);
        
        if (isModelNotFound) {
          console.warn(`Model ${modelName} not available (${errorMessage.substring(0, 200)}), trying next model...`);
          lastError = modelError instanceof Error ? modelError : new Error(String(modelError));
          continue; // Try next model
        }
        // For other errors (parsing, validation), throw immediately
        throw modelError;
      }
    }

    // If all models failed, provide helpful error message
    const errorMsg = lastError?.message || 'Unknown error';
    throw new Error(
      `All Gemini models failed. Last error: ${errorMsg.substring(0, 300)}. ` +
      `Please verify your GEMINI_API_KEY is valid and has access to Gemini models. ` +
      `You can check available models at: https://ai.google.dev/models/gemini`
    );
  } catch (error) {
    console.error('Gemini API error:', error);
    
    // Re-throw with more context if it's a parsing/validation error
    if (error instanceof SyntaxError) {
      throw new Error(`Failed to parse AI response as JSON: ${error.message}`);
    }
    if (error instanceof Error && error.message.includes('Invalid analysis structure')) {
      throw error;
    }
    
    // For API errors, throw with context
    throw new Error(`Failed to analyze resume: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

// Mock job match analysis for demo purposes
function generateMockJobMatch(request: JobMatchRequest): any {
  const matchScore = Math.floor(Math.random() * 30) + 65; // 65-95 range
  const matchGrade = matchScore >= 85 ? 'Excellent' : matchScore >= 75 ? 'Good' : matchScore >= 60 ? 'Fair' : 'Poor';

  return {
    matchScore,
    matchGrade,
    summary: `Your resume shows a ${matchGrade.toLowerCase()} match with this job posting. ${matchScore >= 80 ? 'You have strong alignment with most requirements.' : matchScore >= 65 ? 'There are several areas where you can improve alignment.' : 'Significant improvements are needed to better match this position.'}`,
    keywordAnalysis: {
      matchedKeywords: [
        { keyword: 'React', category: 'technical', importance: 'high', foundIn: 'experience section' },
        { keyword: 'TypeScript', category: 'technical', importance: 'high', foundIn: 'skills section' },
        { keyword: 'Node.js', category: 'technical', importance: 'medium', foundIn: 'experience section' },
        { keyword: 'Team Leadership', category: 'soft skills', importance: 'medium', foundIn: 'experience section' },
      ],
      missingKeywords: [
        { keyword: 'Docker', category: 'technical', importance: 'high', suggestion: 'Add if you have experience, or consider learning' },
        { keyword: 'Kubernetes', category: 'technical', importance: 'high', suggestion: 'Add if you have experience, or consider learning' },
        { keyword: 'AWS', category: 'technical', importance: 'medium', suggestion: 'Add cloud platform experience if available' },
      ],
      matchPercentage: Math.floor(matchScore * 0.9),
    },
    skillsGapAnalysis: {
      matchedSkills: ['React', 'TypeScript', 'Node.js', 'JavaScript', 'Git'],
      missingCriticalSkills: ['Docker', 'Kubernetes'],
      missingPreferredSkills: ['AWS', 'CI/CD', 'Microservices'],
      skillsMatchPercentage: Math.floor(matchScore * 0.85),
      recommendations: ['Learn Docker containerization', 'Get AWS certification', 'Add CI/CD experience'],
    },
    experienceAlignment: {
      score: matchScore - 5,
      yearsRequired: '3-5 years',
      yearsInResume: '4 years',
      relevantExperience: ['Full-stack development with React and Node.js', 'Led team of 3 developers'],
      gaps: ['Missing: cloud platform experience'],
      suggestions: ['Highlight project leadership in current role', 'Emphasize scalable system design'],
    },
    educationAlignment: {
      score: 90,
      meets: true,
      required: "Bachelor's in Computer Science or related",
      candidate: "Bachelor's in Software Engineering",
      notes: 'Meets requirement',
    },
    atsCompatibility: {
      score: matchScore + 5,
      issues: ['Using tables for layout', 'Missing standard section headers'],
      strengths: ['Clear section headers', 'Standard date format', 'Keyword-rich content'],
      recommendations: ['Remove tables', 'Use standard headers like "Work Experience"'],
    },
    tailoredRecommendations: [
      {
        priority: 'critical',
        category: 'keywords',
        issue: 'Missing key technology: Kubernetes',
        action: 'Add Kubernetes to skills section if you have experience',
        impact: 'Could increase match score by 8-12%',
        example: "Add under Technical Skills: 'Container orchestration with Kubernetes (K8s)'",
      },
      {
        priority: 'high',
        category: 'experience',
        issue: 'Not quantifying achievements',
        action: 'Add specific metrics to your achievements',
        impact: 'Could increase match score by 5-8%',
        example: 'Instead of "Developed web applications", use "Engineered scalable web applications using React and Node.js, serving 50K+ daily active users"',
      },
    ],
    sectionScores: {
      skills: matchScore - 10,
      experience: matchScore,
      education: 90,
      keywords: matchScore - 5,
      formatting: matchScore + 5,
    },
    competitiveAnalysis: {
      estimatedApplicants: '100-200',
      yourRanking: matchScore >= 80 ? 'Top 25%' : matchScore >= 70 ? 'Top 50%' : 'Top 75%',
      strengthsVsCompetition: ['Strong React experience', 'Relevant projects', 'Good education background'],
      weaknessesVsCompetition: ['Less cloud experience than typical candidate', 'Missing some modern tools'],
    },
    optimizationPriority: [
      'Add missing critical keywords: Docker, Kubernetes',
      'Quantify achievements in current role',
      'Add AWS certification if available',
      'Rewrite summary to match job description tone',
      'Use exact terminology from job posting',
    ],
    rewriteSuggestions: [
      {
        section: 'summary',
        original: 'Experienced software developer',
        improved: 'Full-stack software engineer with 4+ years of experience building scalable web applications using React, Node.js, and TypeScript',
        reason: 'More specific, uses job description keywords, includes metrics',
      },
    ],
  };
}

export async function analyzeJobMatch(request: JobMatchRequest) {
  // Check if API key is available
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'your_api_key_here' || apiKey === '') {
    throw new Error('GEMINI_API_KEY is not configured. Please set your Gemini API key in the .env.local file.');
  }

  // Basic validation
  if (apiKey.length < 20) {
    throw new Error('GEMINI_API_KEY appears to be invalid. Please check your API key in the .env.local file.');
  }

  const prompt = `You are an expert ATS (Applicant Tracking System) analyzer and career coach. Analyze how well this resume matches the given job description.

JOB DESCRIPTION:
${request.jobDescription.substring(0, 10000)}${request.jobDescription.length > 10000 ? '... (truncated)' : ''}

RESUME:
${request.resumeText.substring(0, 50000)}${request.resumeText.length > 50000 ? '... (truncated)' : ''}

Provide a comprehensive job match analysis in the following JSON structure:

{
  "matchScore": 0-100,
  "matchGrade": "Excellent/Good/Fair/Poor",
  "summary": "2-3 sentence summary of the match quality",
  "keywordAnalysis": {
    "matchedKeywords": [
      { "keyword": "React", "category": "technical", "importance": "high", "foundIn": "experience section" }
    ],
    "missingKeywords": [
      { "keyword": "Docker", "category": "technical", "importance": "high", "suggestion": "Add if you have experience, or consider learning" }
    ],
    "matchPercentage": 0-100
  },
  "skillsGapAnalysis": {
    "matchedSkills": ["skill1", "skill2"],
    "missingCriticalSkills": ["skill3", "skill4"],
    "missingPreferredSkills": ["skill5"],
    "skillsMatchPercentage": 0-100,
    "recommendations": ["Learn Docker", "Get AWS certification"]
  },
  "experienceAlignment": {
    "score": 0-100,
    "yearsRequired": "3-5 years",
    "yearsInResume": "4 years",
    "relevantExperience": ["experience 1", "experience 2"],
    "gaps": ["Missing: team leadership experience"],
    "suggestions": ["Highlight project leadership in current role"]
  },
  "educationAlignment": {
    "score": 0-100,
    "meets": true/false,
    "required": "Bachelor's in Computer Science",
    "candidate": "Bachelor's in Software Engineering",
    "notes": "Meets requirement"
  },
  "atsCompatibility": {
    "score": 0-100,
    "issues": ["Using tables for layout", "Missing standard section headers"],
    "strengths": ["Clear section headers", "Standard date format"],
    "recommendations": ["Remove tables", "Use standard headers like 'Work Experience'"]
  },
  "tailoredRecommendations": [
    {
      "priority": "critical/high/medium/low",
      "category": "keywords/experience/skills/format",
      "issue": "Missing key technology: Kubernetes",
      "action": "Add Kubernetes to skills section if you have experience",
      "impact": "Could increase match score by 8-12%",
      "example": "Add under Technical Skills: 'Container orchestration with Kubernetes (K8s)'"
    }
  ],
  "sectionScores": {
    "skills": 0-100,
    "experience": 0-100,
    "education": 0-100,
    "keywords": 0-100,
    "formatting": 0-100
  },
  "competitiveAnalysis": {
    "estimatedApplicants": "100-200",
    "yourRanking": "Top 25%",
    "strengthsVsCompetition": ["Strong React experience", "Relevant projects"],
    "weaknessesVsCompetition": ["Less cloud experience than typical candidate"]
  },
  "optimizationPriority": [
    "1. Add missing critical keywords: Docker, Kubernetes",
    "2. Quantify achievements in current role",
    "3. Add AWS certification if available",
    "4. Rewrite summary to match job description tone",
    "5. Use exact terminology from job posting"
  ],
  "rewriteSuggestions": [
    {
      "section": "summary/experience/skills",
      "original": "Developed web applications",
      "improved": "Engineered scalable web applications using React and Node.js, serving 50K+ daily active users",
      "reason": "More specific, uses job description keywords, includes metrics"
    }
  ]
}

Be specific, actionable, and honest in your assessment. Focus on concrete improvements that will increase the match score.

IMPORTANT: Respond with ONLY valid JSON, no additional text, no markdown code blocks, no explanations. Just the raw JSON object.`;

  try {
    // Try multiple model names in order of preference
    // Try different naming formats as API may vary by region/key
    const modelNames = [
      'gemini-1.5-flash-latest',
      'gemini-1.5-pro-latest', 
      'gemini-1.5-flash',
      'gemini-1.5-pro',
      'gemini-pro',
      'models/gemini-1.5-flash',
      'models/gemini-1.5-pro',
    ];
    let lastError: Error | null = null;

    for (const modelName of modelNames) {
      try {
        // Clean model name (remove 'models/' prefix if SDK adds it)
        const cleanModelName = modelName.replace(/^models\//, '');
        const model = genAI.getGenerativeModel({ model: cleanModelName });
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Remove markdown code blocks if present
        let cleanJson = text.trim();
        cleanJson = cleanJson.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
        
        // Extract JSON from response
        const jsonMatch = cleanJson.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
          throw new Error('Failed to extract JSON from job match response');
        }
        
        cleanJson = jsonMatch[0];

        const analysis = JSON.parse(cleanJson);

        // Validate required fields
        if (!analysis.matchScore || typeof analysis.matchScore !== 'number') {
          throw new Error('Invalid job match analysis structure: missing or invalid matchScore');
        }
        if (!analysis.keywordAnalysis || typeof analysis.keywordAnalysis !== 'object') {
          throw new Error('Invalid job match analysis structure: missing keywordAnalysis');
        }

        // Success - return the analysis
        return analysis;
      } catch (modelError: any) {
        // Check for model not found errors (404, not found, not supported)
        const errorMessage = modelError?.message || modelError?.toString() || '';
        const isModelNotFound = 
          errorMessage.includes('404') || 
          errorMessage.includes('not found') ||
          errorMessage.includes('not supported') ||
          errorMessage.includes('is not found for API version') ||
          (modelError?.status === 404);
        
        if (isModelNotFound) {
          console.warn(`Model ${modelName} not available for job match (${errorMessage.substring(0, 200)}), trying next model...`);
          lastError = modelError instanceof Error ? modelError : new Error(String(modelError));
          continue; // Try next model
        }
        // For other errors (parsing, validation), throw immediately
        throw modelError;
      }
    }

    // If all models failed, provide helpful error message
    const errorMsg = lastError?.message || 'Unknown error';
    throw new Error(
      `All Gemini models failed for job match. Last error: ${errorMsg.substring(0, 300)}. ` +
      `Please verify your GEMINI_API_KEY is valid and has access to Gemini models. ` +
      `You can check available models at: https://ai.google.dev/models/gemini`
    );
  } catch (error) {
    console.error('Gemini API error:', error);
    
    // Re-throw with more context if it's a parsing/validation error
    if (error instanceof SyntaxError) {
      throw new Error(`Failed to parse job match response as JSON: ${error.message}`);
    }
    if (error instanceof Error && error.message.includes('Invalid job match analysis structure')) {
      throw error;
    }
    
    // For API errors, throw with context
    throw new Error(`Failed to analyze job match: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

