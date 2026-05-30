import { NextRequest, NextResponse } from "next/server";
import { computeScore } from "@/services/atsEngine";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { resumeId, jdId } = body;

    if (!resumeId || !jdId) {
      return NextResponse.json(
        { error: "Both resumeId and jdId are required" },
        { status: 400 }
      );
    }

    const result = await computeScore(resumeId, jdId);

    return NextResponse.json({
      success: true,
      result,
    });
  } catch (error) {
    console.error("ATS scoring error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to compute ATS score",
      },
      { status: 500 }
    );
  }
}