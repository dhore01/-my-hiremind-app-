import { NextRequest, NextResponse } from "next/server";
import { analyzeJobDescription } from "@/services/aiExtraction";
import { saveJobDescription } from "@/services/dbService";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { text, userId, title, company } = body;

    if (!text || typeof text !== "string" || text.trim().length < 20) {
      return NextResponse.json(
        { error: "Job description text is required (minimum 20 characters)" },
        { status: 400 }
      );
    }

    // Step 1: AI analyze the JD
    let analysis;
    try {
      analysis = await analyzeJobDescription(text);
    } catch (err) {
      return NextResponse.json({
        id: null,
        message: "JD analysis failed (API key may not be configured).",
        analysis: null,
      });
    }

    // Step 2: Save to database
    const id = await saveJobDescription({
      userId: userId || undefined,
      title: title || analysis.title || "",
      company: company || analysis.company || "",
      rawText: text,
      parsedJson: JSON.stringify(analysis),
      requiredSkills: JSON.stringify(analysis.requiredSkills),
      experienceLevel: analysis.experienceLevel,
      tools: JSON.stringify(analysis.tools),
      keywords: JSON.stringify(analysis.keywords),
    });

    return NextResponse.json({
      id,
      message: "Job description analyzed successfully",
      analysis: {
        title: analysis.title,
        company: analysis.company,
        requiredSkills: analysis.requiredSkills,
        preferredSkills: analysis.preferredSkills,
        experienceLevel: analysis.experienceLevel,
        tools: analysis.tools,
        keywords: analysis.keywords,
        responsibilities: analysis.responsibilities,
        minYearsExperience: analysis.minYearsExperience,
        educationRequired: analysis.educationRequired,
      },
    });
  } catch (error) {
    console.error("JD analysis error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to analyze job description" },
      { status: 500 }
    );
  }
}