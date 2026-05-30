/**
 * AI-Powered Resume Optimization Service
 *
 * Uses OpenAI to optimize resume content based on a job description.
 */

import OpenAI from "openai";
import { getResume } from "./dbService";
import { getJobDescription } from "./dbService";
import type { ResumeRecord } from "./dbService";
import type { JDRecord } from "./dbService";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface OptimizationResult {
  optimizedSummary: string;
  tailoredExperience: {
    original: string;
    optimized: string;
    reason: string;
  }[];
  recommendedSkills: string[];
  contentSuggestions: string[];
}

// ---------------------------------------------------------------------------
// OpenAI client
// ---------------------------------------------------------------------------
function getClient(): OpenAI {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error("OPENAI_API_KEY is not set.");
  return new OpenAI({ apiKey });
}

// ---------------------------------------------------------------------------
// Optimization
// ---------------------------------------------------------------------------
const OPTIMIZATION_PROMPT = `You are an expert resume writer and ATS optimization specialist. 

Analyze the following RESUME and JOB DESCRIPTION, then produce an optimized version.

RESUME DATA:
{resumeData}

JOB DESCRIPTION:
{jdData}

Return ONLY valid JSON (no markdown, no code fences) with this exact structure:
{
  "optimizedSummary": "A compelling 3-4 sentence professional summary optimized for this specific job. Include key skills from the JD.",
  "tailoredExperience": [
    {
      "original": "The original bullet point text",
      "optimized": "Rewritten bullet incorporating JD keywords and quantifying impact",
      "reason": "Brief explanation of what was changed and why"
    }
  ],
  "recommendedSkills": ["Skill1", "Skill2", "Skill3"],
  "contentSuggestions": [
    "Specific suggestion for improving the resume for this role"
  ]
}

Optimization rules:
- Use active voice and strong action verbs
- Quantify achievements where possible (%, $, numbers)
- Incorporate keywords from the job description naturally
- Keep each bullet point to 1-2 lines
- Maintain truthfulness — don't fabricate experience
- Focus on transferable skills and relevant experience
`;

export async function optimizeResumeForJD(
  resumeId: string,
  jdId: string
): Promise<OptimizationResult> {
  const resume = (await getResume(resumeId)) as ResumeRecord | null;
  const jd = (await getJobDescription(jdId)) as JDRecord | null;

  if (!resume || !jd) {
    throw new Error("Resume or Job Description not found. Check the IDs.");
  }

  // Build a structured summary of resume data
  const resumeSkills: string[] = JSON.parse(resume.skills || "[]");
  const resumeExperience = JSON.parse(resume.experience || "[]");
  const resumeEducation = JSON.parse(resume.education || "[]");
  const resumeCerts = JSON.parse(resume.certifications || "[]");
  const resumeProjects = JSON.parse(resume.projects || "[]");
  const parsedResume = JSON.parse(resume.parsedJson || "{}");

  const resumeData = JSON.stringify(
    {
      summary: parsedResume.summary || "",
      skills: resumeSkills,
      experience: resumeExperience,
      education: resumeEducation,
      certifications: resumeCerts,
      projects: resumeProjects,
    },
    null,
    2
  );

  // Build JD data
  const jdRequiredSkills: string[] = JSON.parse(jd.requiredSkills || "[]");
  const jdKeywords: string[] = JSON.parse(jd.keywords || "[]");
  const parsedJD = JSON.parse(jd.parsedJson || "{}");

  const jdData = JSON.stringify(
    {
      title: jd.title,
      company: jd.company,
      requiredSkills: jdRequiredSkills,
      keywords: jdKeywords,
      experienceLevel: (parsedJD as any).experienceLevel || "",
      responsibilities: (parsedJD as any).responsibilities || [],
    },
    null,
    2
  );

  // Call OpenAI
  const client = getClient();
  const prompt = OPTIMIZATION_PROMPT
    .replace("{resumeData}", resumeData)
    .replace("{jdData}", jdData);

  const response = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL || "gpt-4o-mini",
    messages: [
      { role: "system", content: "You optimize resumes for ATS compatibility and impact. Return only valid JSON." },
      { role: "user", content: prompt },
    ],
    temperature: 0.3,
    max_tokens: 4096,
  });

  const content = response.choices[0]?.message?.content || "{}";
  return parseJSON<OptimizationResult>(content) || {
    optimizedSummary: "",
    tailoredExperience: [],
    recommendedSkills: [],
    contentSuggestions: [],
  };
}

// ---------------------------------------------------------------------------
// Helper
// ---------------------------------------------------------------------------
function parseJSON<T>(content: string): T | null {
  let cleaned = content.replace(/```(?:json)?\s*/g, "").trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start !== -1 && end !== -1) cleaned = cleaned.slice(start, end + 1);
  try {
    return JSON.parse(cleaned) as T;
  } catch {
    return null;
  }
}