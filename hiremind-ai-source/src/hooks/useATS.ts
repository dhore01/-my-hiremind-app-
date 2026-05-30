"use client";

import { useState, useCallback } from "react";

export interface ATSResult {
  overallScore: number;
  keywordMatch: { score: number; matched: string[]; missing: string[]; totalKeywords: number };
  skillsGap: { matchedSkills: string[]; missingRequired: string[]; missingPreferred: string[]; matchRate: number };
  experienceMatch: { resumeYears: number | null; requiredYears: number | null; sufficient: boolean; score: number };
  sectionCompleteness: { score: number; contact: boolean; summary: boolean; experience: boolean; education: boolean; skills: boolean; certifications: boolean };
  suggestions: { category: string; message: string; severity: string; impact: number }[];
}

interface UseATSReturn {
  result: ATSResult | null;
  isAnalyzing: boolean;
  error: string | null;
  runAnalysis: (resumeId: string, jdId: string) => Promise<void>;
  reset: () => void;
}

export function useATS(): UseATSReturn {
  const [result, setResult] = useState<ATSResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runAnalysis = useCallback(async (resumeId: string, jdId: string) => {
    setIsAnalyzing(true);
    setError(null);
    try {
      const res = await fetch("/api/ats/score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeId, jdId }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || "Analysis failed");
      setResult(data.result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to analyze resume");
    } finally {
      setIsAnalyzing(false);
    }
  }, []);

  const reset = useCallback(() => {
    setResult(null);
    setError(null);
  }, []);

  return { result, isAnalyzing, error, runAnalysis, reset };
}