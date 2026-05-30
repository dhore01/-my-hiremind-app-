import { NextRequest, NextResponse } from "next/server";
import { getJobDescription } from "@/services/dbService";
import type { JDRecord } from "@/services/dbService";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const record = (await getJobDescription(id)) as JDRecord | null;

    if (!record) {
      return NextResponse.json({ error: "Job description not found" }, { status: 404 });
    }

    return NextResponse.json({
      id: record.id,
      title: record.title,
      company: record.company,
      analysis: JSON.parse(record.parsedJson || "{}"),
      requiredSkills: JSON.parse(record.requiredSkills || "[]"),
      experienceLevel: record.experienceLevel,
      tools: JSON.parse(record.tools || "[]"),
      keywords: JSON.parse(record.keywords || "[]"),
    });
  } catch {
    return NextResponse.json({ error: "Failed to retrieve job description" }, { status: 500 });
  }
}
