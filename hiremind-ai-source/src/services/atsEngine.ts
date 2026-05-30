/**
 * ATS Scoring and Matching Engine
 *
 * Computes a semantic match score between a parsed resume and a job description.
 * Uses structured data from AI extraction services.
 */

import { getResume } from "./dbService";
import { getJobDescription } from "./dbService";
import type { ResumeRecord } from "./dbService";
import type { JDRecord } from "./dbService";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface ATSMatchResult {
  overallScore: number;
  keywordMatch: {
    score: number;
    matched: string[];
    missing: string[];
    totalKeywords: number;
  };
  skillsGap: {
    matchedSkills: string[];
    missingRequired: string[];
    missingPreferred: string[];
    matchRate: number;
  };
  experienceMatch: {
    resumeYears: number | null;
    requiredYears: number | null;
    sufficient: boolean;
    score: number;
  };
  sectionCompleteness: {
    score: number;
    contact: boolean;
    summary: boolean;
    experience: boolean;
    education: boolean;
    skills: boolean;
    certifications: boolean;
  };
  suggestions: {
    category: string;
    message: string;
    severity: "critical" | "warning" | "info";
    impact: number;
  }[];
}

// ---------------------------------------------------------------------------
// Core scoring
// ---------------------------------------------------------------------------

export async function computeScore(
  resumeId: string,
  jdId: string
): Promise<ATSMatchResult> {
  const resume = (await getResume(resumeId)) as ResumeRecord | null;
  const jd = (await getJobDescription(jdId)) as JDRecord | null;

  if (!resume || !jd) {
    throw new Error(
      "Resume or Job Description not found. Check the IDs."
    );
  }

  // Parse stored JSON fields
  const resumeSkills: string[] = JSON.parse(resume.skills || "[]");
  const resumeExperience: string = resume.experience || "[]";
  const resumeEducation: string = resume.education || "[]";
  const resumeCerts: string[] = JSON.parse(resume.certifications || "[]");
  const parsedJson = JSON.parse(resume.parsedJson || "{}");
  const resumeSummary: string = parsedJson.summary || "";

  const jdRequiredSkills: string[] = JSON.parse(jd.requiredSkills || "[]");
  const jdPrefSkills: string[] = JSON.parse(
    (jd as any).preferredSkills || "[]"
  );
  const jdKeywords: string[] = JSON.parse(jd.keywords || "[]");
  const jdMinExp: number | null = (JSON.parse(jd.parsedJson || "{}") as any)
    .minYearsExperience || null;

  const allText = (resume.rawText || "").toLowerCase();
  const jdText = (jd.rawText || "").toLowerCase();

  // ---------------------------------------------------------------
  // 1. Keyword Match (35% weight)
  // ---------------------------------------------------------------
  const allKeywords = [...new Set([...jdRequiredSkills, ...jdKeywords])];
  const matched: string[] = [];
  const missing: string[] = [];

  for (const kw of allKeywords) {
    const kwLower = kw.toLowerCase();
    const found =
      resumeSkills.some((s) => s.toLowerCase().includes(kwLower)) ||
      allText.includes(kwLower);
    if (found) matched.push(kw);
    else missing.push(kw);
  }

  const keywordScore =
    allKeywords.length > 0
      ? Math.round((matched.length / allKeywords.length) * 100)
      : 0;

  // ---------------------------------------------------------------
  // 2. Skills Gap (30% weight)
  // ---------------------------------------------------------------
  const matchedSkills = resumeSkills.filter((s) =>
    jdRequiredSkills.some((r) => r.toLowerCase() === s.toLowerCase())
  );
  const missingRequired = jdRequiredSkills.filter(
    (r) =>
      !resumeSkills.some((s) => s.toLowerCase() === r.toLowerCase())
  );
  const missingPreferred = jdPrefSkills.filter(
    (p) =>
      !resumeSkills.some((s) => s.toLowerCase() === p.toLowerCase())
  );
  const skillsMatchRate =
    jdRequiredSkills.length > 0
      ? matchedSkills.length / jdRequiredSkills.length
      : 0;
  const skillsScore = Math.round(skillsMatchRate * 100);

  // ---------------------------------------------------------------
  // 3. Experience Match (20% weight)
  // ---------------------------------------------------------------
  let resumeYears: number | null = null;
  const expEntries = JSON.parse(resumeExperience);
  if (Array.isArray(expEntries)) {
    const totalMonths = expEntries.reduce(
      (acc: number, exp: any) => acc + estimateMonths(exp.startDate, exp.endDate),
      0
    );
    resumeYears = Math.round(totalMonths / 12);
  }

  const expScore =
    jdMinExp !== null && resumeYears !== null
      ? resumeYears >= jdMinExp
        ? 100
        : Math.round((resumeYears / jdMinExp) * 100)
      : 70; // Neutral if no data

  // ---------------------------------------------------------------
  // 4. Section Completeness (15% weight)
  // ---------------------------------------------------------------
  const hasContact = !!allText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  const hasSummary = resumeSummary.length > 50;
  const hasExp = resumeExperience.length > 100 &&
    JSON.parse(resumeExperience).length > 0;
  const hasEdu = resumeEducation.length > 50;
  const hasSkills = resumeSkills.length > 0;
  const hasCerts = resumeCerts.length > 0;

  const sections = [hasContact, hasSummary, hasExp, hasEdu, hasSkills, hasCerts];
  const sectionScore = Math.round(
    (sections.filter(Boolean).length / sections.length) * 100
  );

  // ---------------------------------------------------------------
  // 5. Overall score (weighted)
  // ---------------------------------------------------------------
  const overallScore = Math.min(
    100,
    Math.round(
      keywordScore * 0.35 + skillsScore * 0.3 + expScore * 0.2 + sectionScore * 0.15
    )
  );

  // ---------------------------------------------------------------
  // 6. Suggestions
  // ---------------------------------------------------------------
  const suggestions: ATSMatchResult["suggestions"] = [];

  if (missingRequired.length > 0) {
    suggestions.push({
      category: "Skills",
      message: `Add these required skills to your resume: ${missingRequired.slice(0, 5).join(", ")}${missingRequired.length > 5 ? "..." : ""}`,
      severity: "critical",
      impact: Math.min(100, missingRequired.length * 15),
    });
  }

  if (missingPreferred.length > 0) {
    suggestions.push({
      category: "Skills",
      message: `Consider adding preferred skills: ${missingPreferred.slice(0, 4).join(", ")}`,
      severity: "warning",
      impact: Math.min(60, missingPreferred.length * 10),
    });
  }

  if (jdMinExp !== null && resumeYears !== null && resumeYears < jdMinExp) {
    suggestions.push({
      category: "Experience",
      message: `Job requires ${jdMinExp}+ years; resume shows ~${resumeYears} years. Highlight relevant projects to compensate.`,
      severity: "warning",
      impact: Math.max(0, 100 - expScore),
    });
  }

  if (!hasSummary) {
    suggestions.push({
      category: "Summary",
      message: "Add a professional summary to give ATS systems context about your profile.",
      severity: "info",
      impact: 15,
    });
  }

  if (!hasCerts) {
    suggestions.push({
      category: "Certifications",
      message: "Adding relevant certifications can increase ATS match rate.",
      severity: "info",
      impact: 10,
    });
  }

  if (keywordScore < 50) {
    suggestions.push({
      category: "Keywords",
      message: `Only ${keywordScore}% of keywords matched. Tailor your resume with job-specific terminology from the description.`,
      severity: "critical",
      impact: 40,
    });
  }

  suggestions.sort((a, b) => b.impact - a.impact);

  return {
    overallScore,
    keywordMatch: {
      score: keywordScore,
      matched,
      missing,
      totalKeywords: allKeywords.length,
    },
    skillsGap: {
      matchedSkills,
      missingRequired,
      missingPreferred,
      matchRate: Math.round(skillsMatchRate * 100),
    },
    experienceMatch: {
      resumeYears,
      requiredYears: jdMinExp,
      sufficient: jdMinExp === null || (resumeYears !== null && resumeYears >= jdMinExp),
      score: expScore,
    },
    sectionCompleteness: {
      score: sectionScore,
      contact: hasContact,
      summary: hasSummary,
      experience: hasExp,
      education: hasEdu,
      skills: hasSkills,
      certifications: hasCerts,
    },
    suggestions,
  };
}

// ---------------------------------------------------------------------------
// Helper: estimate months from date strings like "Jan 2020" or "2020"
// ---------------------------------------------------------------------------
function estimateMonths(start: string, end: string): number {
  const parseDateToMonths = (dateStr: string): number => {
    if (!dateStr || dateStr.toLowerCase() === "present") {
      return new Date().getFullYear() * 12 + new Date().getMonth();
    }
    const months: Record<string, number> = {
      jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5,
      jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11,
    };
    const parts = dateStr.trim().split(/\s+/);
    if (parts.length >= 2) {
      const m = months[parts[0].toLowerCase().slice(0, 3)];
      const y = parseInt(parts[1]);
      if (m !== undefined && !isNaN(y)) return y * 12 + m;
    }
    const y = parseInt(dateStr);
    if (!isNaN(y)) return y * 12 + 6; // Assume mid-year
    return new Date().getFullYear() * 12 + new Date().getMonth();
  };

  return Math.max(0, parseDateToMonths(end) - parseDateToMonths(start));
}