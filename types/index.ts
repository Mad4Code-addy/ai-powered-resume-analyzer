export interface ResumeAnalysis {
  overallScore: number;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  categoryScores: {
    content: number;
    formatting: number;
    keywords: number;
    atsCompatibility: number;
    grammar: number;
  };
  recommendations: Recommendation[];
  industryInsights?: string;
  keywordAnalysis: {
    present: string[];
    missing: string[];
  };
  jobMatchAnalysis?: JobMatchAnalysis;
}

export interface Recommendation {
  category: string;
  priority: 'high' | 'medium' | 'low';
  issue: string;
  suggestion: string;
  example?: string;
}

export interface UploadFormData {
  file: File | null;
  jobTitle?: string;
  industry?: string;
  yearsOfExperience?: string;
  additionalContext?: string;
}

export interface JobMatchAnalysis {
  matchScore: number;
  matchGrade: 'Excellent' | 'Good' | 'Fair' | 'Poor';
  summary: string;
  
  keywordAnalysis: {
    matchedKeywords: {
      keyword: string;
      category: string;
      importance: 'high' | 'medium' | 'low';
      foundIn: string;
    }[];
    missingKeywords: {
      keyword: string;
      category: string;
      importance: 'high' | 'medium' | 'low';
      suggestion: string;
    }[];
    matchPercentage: number;
  };
  
  skillsGapAnalysis: {
    matchedSkills: string[];
    missingCriticalSkills: string[];
    missingPreferredSkills: string[];
    skillsMatchPercentage: number;
    recommendations: string[];
  };
  
  experienceAlignment: {
    score: number;
    yearsRequired: string;
    yearsInResume: string;
    relevantExperience: string[];
    gaps: string[];
    suggestions: string[];
  };
  
  educationAlignment: {
    score: number;
    meets: boolean;
    required: string;
    candidate: string;
    notes: string;
  };
  
  atsCompatibility: {
    score: number;
    issues: string[];
    strengths: string[];
    recommendations: string[];
  };
  
  tailoredRecommendations: {
    priority: 'critical' | 'high' | 'medium' | 'low';
    category: string;
    issue: string;
    action: string;
    impact: string;
    example?: string;
  }[];
  
  sectionScores: {
    skills: number;
    experience: number;
    education: number;
    keywords: number;
    formatting: number;
  };
  
  competitiveAnalysis?: {
    estimatedApplicants: string;
    yourRanking: string;
    strengthsVsCompetition: string[];
    weaknessesVsCompetition: string[];
  };
  
  optimizationPriority: string[];
  
  rewriteSuggestions?: {
    section: string;
    original: string;
    improved: string;
    reason: string;
  }[];
}

export interface JobInfo {
  title: string;
  company: string;
  description: string;
  url?: string;
}

