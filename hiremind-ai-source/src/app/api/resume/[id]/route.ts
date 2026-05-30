import { NextRequest, NextResponse } from "next/server";
import { getResume } from "@/services/dbService";
import type { ResumeRecord } from "@/services/dbService";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const record = (await getResume(id)) as ResumeRecord | null;

    if (!record) {
      return NextResponse.json({ error: "Resume not found" }, { status: 404 });
    }

    return NextResponse.json({
      id: record.id,
      filename: record.filename,
      parsed: JSON.parse(record.parsedJson || "{}"),
      skills: JSON.parse(record.skills || "[]"),
      experience: JSON.parse(record.experience || "[]"),
      education: JSON.parse(record.education || "[]"),
      certifications: JSON.parse(record.certifications || "[]"),
      projects: JSON.parse(record.projects || "[]"),
    });
  } catch {
    return NextResponse.json({ error: "Failed to retrieve resume" }, { status: 500 });
  }
}