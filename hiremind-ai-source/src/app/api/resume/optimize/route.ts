import { NextRequest, NextResponse } from "next/server";
import { optimizeResumeForJD } from "@/services/optimizationService";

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

    let result;
    try {
      result = await optimizeResumeForJD(resumeId, jdId);
    } catch (err) {
      const message = err instanceof Error ? err.message : "";
      if (message.includes("OPENAI_API_KEY")) {
        return NextResponse.json({
          success: false,
          message: "AI optimization requires an OPENAI_API_KEY to be configured.",
          result: null,
        });
      }
      throw err;
    }

    return NextResponse.json({ success: true, result });
  } catch (error) {
    console.error("Resume optimization error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to optimize resume",
      },
      { status: 500 }
    );
  }
}