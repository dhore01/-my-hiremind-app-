/**
 * AI-Powered Mock Interview Service
 *
 * Generates interview questions and evaluates responses using OpenAI.
 */

import OpenAI from "openai";

export type InterviewType = "behavioral" | "technical" | "general";

export interface InterviewQuestion {
  id: string;
  text: string;
  type: "behavioral" | "technical" | "situational";
  category: string;
}

export interface AnswerFeedback {
  questionText: string;
  score: number;
  strengths: string[];
  improvements: string[];
  suggestedAnswer: string;
  keywordCoverage: { keyword: string; used: boolean }[];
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
// 1. Dynamic Question Generation
// ---------------------------------------------------------------------------
const QUESTION_PROMPT = `You are an expert interviewer. Generate 5 interview questions for the given role and interview type.

Return ONLY valid JSON array (no markdown, no code fences):
[
  {
    "id": "q1",
    "text": "Question text here",
    "type": "behavioral" | "technical" | "situational",
    "category": "e.g., Leadership, Problem Solving, React, System Design"
  }
]

Role: {role}
Type: {type}
`;

export async function generateQuestions(
  role: string,
  type: InterviewType
): Promise<InterviewQuestion[]> {
  const client = getClient();
  const prompt = QUESTION_PROMPT.replace("{role}", role).replace("{type}", type);

  const response = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL || "gpt-4o-mini",
    messages: [
      { role: "system", content: "You generate interview questions. Return only valid JSON." },
      { role: "user", content: prompt },
    ],
    temperature: 0.7,
    max_tokens: 2048,
  });

  const content = response.choices[0]?.message?.content || "[]";
  return parseJSON<InterviewQuestion[]>(content) || [];
}

// ---------------------------------------------------------------------------
// 2. AI Response Evaluation
// ---------------------------------------------------------------------------
const EVALUATE_PROMPT = `You are an expert interview coach. Evaluate the candidate's answer to the interview question.

Question: {question}
Answer: {answer}

Return ONLY valid JSON (no markdown, no code fences):
{
  "score": 75,
  "strengths": ["Clear structure", "Specific example given"],
  "improvements": ["Could quantify results", "Add more technical depth"],
  "suggestedAnswer": "A model answer that demonstrates the ideal response...",
  "keywords": ["keyword1", "keyword2"],
  "keywordCoverage": ["keyword1"]
}

Scoring guide:
- 90-100: Exceptional — specific, structured, results-oriented
- 70-89: Good — solid answer with room for improvement
- 50-69: Adequate — covers basics but lacks depth
- Below 50: Needs significant improvement
`;

export async function evaluateAnswer(
  question: InterviewQuestion,
  answer: string
): Promise<AnswerFeedback> {
  const client = getClient();
  const prompt = EVALUATE_PROMPT
    .replace("{question}", question.text)
    .replace("{answer}", answer);

  const response = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL || "gpt-4o-mini",
    messages: [
      { role: "system", content: "You evaluate interview answers. Return only valid JSON." },
      { role: "user", content: prompt },
    ],
    temperature: 0.3,
    max_tokens: 2048,
  });

  const content = response.choices[0]?.message?.content || "{}";
  const parsed = parseJSON<any>(content) || {};

  return {
    questionText: question.text,
    score: parsed.score || 50,
    strengths: parsed.strengths || [],
    improvements: parsed.improvements || [],
    suggestedAnswer: parsed.suggestedAnswer || "",
    keywordCoverage: (parsed.keywords || []).map((kw: string) => ({
      keyword: kw,
      used: (parsed.keywordCoverage || []).includes(kw),
    })),
  };
}

// ---------------------------------------------------------------------------
// Helper
// ---------------------------------------------------------------------------
function parseJSON<T>(content: string): T | null {
  let cleaned = content.replace(/```(?:json)?\s*/g, "").trim();
  const start = cleaned.indexOf("[");
  const end = cleaned.lastIndexOf("]");
  const objStart = cleaned.indexOf("{");
  const objEnd = cleaned.lastIndexOf("}");

  if (start !== -1 && end !== -1 && (objStart === -1 || start < objStart)) {
    cleaned = cleaned.slice(start, end + 1);
  } else if (objStart !== -1 && objEnd !== -1) {
    cleaned = cleaned.slice(objStart, objEnd + 1);
  }

  try {
    return JSON.parse(cleaned) as T;
  } catch {
    return null;
  }
}