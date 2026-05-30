// Shared type definitions for HireMind AI

export type PlanTier = "free" | "premium";

export interface User {
  id: string;
  email: string;
  name?: string;
  plan: PlanTier;
  createdAt: string;
}

export interface JobApplication {
  id: string;
  userId: string;
  company: string;
  role: string;
  jobDescription: string;
  status: "draft" | "applied" | "interviewing" | "offered" | "rejected";
  atsScore?: number;
  createdAt: string;
  updatedAt: string;
}

export interface InterviewPractice {
  id: string;
  userId: string;
  type: "behavioral" | "technical" | "general";
  role: string;
  score: number;
  questionsAnswered: number;
  completedAt: string;
}