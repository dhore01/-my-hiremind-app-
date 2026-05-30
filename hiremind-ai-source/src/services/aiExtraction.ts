/**
 * AI Extraction Service
 *
 * Uses OpenAI to extract structured data from resume text.
 */

import OpenAI from "openai";
import type { ParsedResume } from "./resumeParser";

export interface AIExtractedResume {
  name: string;
  email: string;
  phone: string;
  skills: string[];
  experience: Experience[];
  education: Education[];
  certifications: string[];
  projects: Project[];
  summary: string;
}

export interface Experience {
  company: string;
  title: string;
  startDate: string;
  endDate: string;
  description: string[];
}

export interface Education {
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
}

export interface Project {
  name: string;
  description: string;
  technologies: string[];
  url?: string;
}

// ---------------------------------------------------------------------------
// OpenAI client
// ---------------------------------------------------------------------------
function getClient(): OpenAI {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "OPENAI_API_KEY is not set. Please configure it in your environment."
    );
  }
  return new OpenAI({ apiKey });
}

const EXTRACTION_PROMPT = `You are an expert resume parser. Extract structured JSON from the resume text below.

Return ONLY valid JSON with this exact structure (no markdown, no code fences):
{
  "name": "Full Name",
  "email": "email@example.com",
  "phone": "phone number",
  "skills": ["Skill1", "Skill2"],
  "experience": [
    {
      "company": "Company Name",
      "title": "Job Title",
      "startDate": "Month Year",
      "endDate": "Month Year or Present",
      "description": ["Bullet point 1", "Bullet point 2"]
    }
  ],
  "education": [
    {
      "institution": "University Name",
      "degree": "Degree Type",
      "field": "Field of Study",
      "startDate": "Year",
      "endDate": "Year"
    }
  ],
  "certifications": ["Cert1", "Cert2"],
  "projects": [
    {
      "name": "Project Name",
      "description": "Brief description",
      "technologies": ["Tech1", "Tech2"],
      "url": "optional url"
    }
  ],
  "summary": "Professional summary text"
}

Fill in empty arrays for missing sections. Use empty string for missing fields.

RESUME TEXT:
`;

const JD_ANALYSIS_PROMPT = `You are an expert job description analyst. Extract structured information from the job description below.

Return ONLY valid JSON with this exact structure (no markdown, no code fences):
{
  "title": "Job Title",
  "company": "Company Name (if found)",
  "requiredSkills": ["Skill1", "Skill2"],
  "preferredSkills": ["Skill3", "Skill4"],
  "experienceLevel": "Entry/Mid/Senior/Lead or equivalent",
  "tools": ["Tool1", "Tool2"],
  "keywords": ["Important keyword 1", "Keyword 2"],
  "responsibilities": ["Responsibility 1", "Responsibility 2"],
  "minYearsExperience": number or null,
  "educationRequired": "Degree or null"
}

Fill in empty arrays for missing sections.

JOB DESCRIPTION:
`;

// ---------------------------------------------------------------------------
// Resume extraction
// ---------------------------------------------------------------------------
export async function extractResumeWithAI(
  parsed: ParsedResume
): Promise<AIExtractedResume> {
  const client = getClient();

  const response = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL || "gpt-4o-mini",
    messages: [
      { role: "system", content: "You extract structured data from resumes. Return only valid JSON." },
      { role: "user", content: EXTRACTION_PROMPT + "\n\n" + parsed.rawText },
    ],
    temperature: 0.1,
    max_tokens: 4096,
  });

  const content = response.choices[0]?.message?.content || "{}";
  return parseAIResponse<AIExtractedResume>(content);
}

// ---------------------------------------------------------------------------
// JD analysis
// ---------------------------------------------------------------------------
export interface JDAnalysisResult {
  title: string;
  company: string;
  requiredSkills: string[];
  preferredSkills: string[];
  experienceLevel: string;
  tools: string[];
  keywords: string[];
  responsibilities: string[];
  minYearsExperience: number | null;
  educationRequired: string | null;
}

export async function analyzeJobDescription(text: string): Promise<JDAnalysisResult> {
  const client = getClient();

  const response = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL || "gpt-4o-mini",
    messages: [
      { role: "system", content: "You analyze job descriptions. Return only valid JSON." },
      { role: "user", content: JD_ANALYSIS_PROMPT + "\n\n" + text },
    ],
    temperature: 0.1,
    max_tokens: 4096,
  });

  const content = response.choices[0]?.message?.content || "{}";
  return parseAIResponse<JDAnalysisResult>(content);
}

// ---------------------------------------------------------------------------
// Helper
// ---------------------------------------------------------------------------
function parseAIResponse<T>(content: string): T {
  // Strip any markdown code fences if present
  let cleaned = content.replace(/```(?:json)?\s*/g, "").trim();
  // Find first { and last }
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start !== -1 && end !== -1) {
    cleaned = cleaned.slice(start, end + 1);
  }
  try {
    return JSON.parse(cleaned) as T;
  } catch {
    console.error("Failed to parse AI response as JSON:", cleaned.slice(0, 500));
    // Return a default empty structure based on type
    return {} as T;
  }
}