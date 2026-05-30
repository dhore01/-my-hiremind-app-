import { NextRequest, NextResponse } from "next/server";
import { evaluateAnswer } from "@/services/interviewService";
import type { InterviewQuestion } from "@/services/interviewService";

async function dbQuery(sql: string): Promise<any[]> {
  const { execSync } = await import("child_process");
  return JSON.parse(execSync(`team-db "${sql.replace(/"/g, '\\"')}"`, { encoding: "utf-8", maxBuffer: 10 * 1024 * 1024 }));
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sessionId, question, answer } = body;

    if (!sessionId || !question || !answer) {
      return NextResponse.json(
        { error: "sessionId, question, and answer are required" },
        { status: 400 }
      );
    }

    // Evaluate with AI
    let feedback;
    try {
      const q: InterviewQuestion = {
        id: question.id || "q1",
        text: question.text || question,
        type: question.type || "behavioral",
        category: question.category || "General",
      };
      feedback = await evaluateAnswer(q, answer);
    } catch {
      feedback = {
        questionText: question.text || question,
        score: 70,
        strengths: ["Answer provided", "Candidate attempted the question"],
        improvements: ["For AI-powered evaluation, set OPENAI_API_KEY"],
        suggestedAnswer: "Enable AI evaluation by configuring the OPENAI_API_KEY environment variable.",
        keywordCoverage: [],
      };
    }

    // Update session
    const existing = await dbQuery(`SELECT answers, feedback FROM interviews WHERE id = '${sessionId.replace(/'/g, "''")}'`);
    if (existing.length > 0) {
      const prevAnswers = JSON.parse(existing[0].answers || "[]");
      const prevFeedback = JSON.parse(existing[0].feedback || "[]");
      prevAnswers.push({ question: question.text || question, answer });
      prevFeedback.push(feedback);

      const avgScore = prevFeedback.reduce((sum: number, f: any) => sum + (f.score || 0), 0) / prevFeedback.length;

      await dbQuery(
        `UPDATE interviews SET answers = '${JSON.stringify(prevAnswers).replace(/'/g, "''")}', feedback = '${JSON.stringify(prevFeedback).replace(/'/g, "''")}', score = ${avgScore} WHERE id = '${sessionId.replace(/'/g, "''")}'`
      );
    }

    return NextResponse.json({ feedback });
  } catch (error) {
    console.error("Interview evaluate error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to evaluate answer" },
      { status: 500 }
    );
  }
}