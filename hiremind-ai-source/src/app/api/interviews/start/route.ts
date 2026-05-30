import { NextRequest, NextResponse } from "next/server";
import { generateQuestions } from "@/services/interviewService";
import { randomUUID } from "crypto";

async function dbQuery(sql: string): Promise<any[]> {
  const { execSync } = await import("child_process");
  return JSON.parse(execSync(`team-db "${sql.replace(/"/g, '\\"')}"`, { encoding: "utf-8", maxBuffer: 10 * 1024 * 1024 }));
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { role, type, userId } = body;

    if (!role) {
      return NextResponse.json({ error: "Role is required" }, { status: 400 });
    }
    if (!["behavioral", "technical", "general"].includes(type)) {
      return NextResponse.json({ error: "Type must be: behavioral, technical, or general" }, { status: 400 });
    }

    // Generate questions
    let questions;
    try {
      questions = await generateQuestions(role, type);
    } catch {
      // Fallback questions if AI fails
      questions = [
        { id: "q1", text: `Tell me about your experience with ${role}.`, type: "behavioral", category: "Experience" },
        { id: "q2", text: `What technical skills make you a good fit for ${role}?`, type: "technical", category: "Skills" },
        { id: "q3", text: "Describe a challenging project and how you overcame obstacles.", type: "situational", category: "Problem Solving" },
        { id: "q4", text: "Where do you see yourself in 5 years?", type: "behavioral", category: "Career Goals" },
        { id: "q5", text: "How do you stay current with industry trends?", type: "general", category: "Growth" },
      ];
    }

    // Save session
    const id = randomUUID();
    await dbQuery(
      `INSERT INTO interviews (id, user_id, role, type, questions) VALUES ('${id}', '${(userId || "").replace(/'/g, "''")}', '${role.replace(/'/g, "''")}', '${type}', '${JSON.stringify(questions).replace(/'/g, "''")}')`
    );

    return NextResponse.json({
      sessionId: id,
      questions,
      totalQuestions: questions.length,
    });
  } catch (error) {
    console.error("Interview start error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to start interview" },
      { status: 500 }
    );
  }
}