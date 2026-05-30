import { NextRequest, NextResponse } from "next/server";
import { parseResumeFromText } from "@/services/resumeParser";
import { extractResumeWithAI } from "@/services/aiExtraction";
import { saveResume } from "@/services/dbService";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const userId = formData.get("userId") as string | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const buffer = await file.arrayBuffer();
    const fileType = file.name.split(".").pop()?.toLowerCase() || "txt";
    let rawText: string;

    if (fileType === "pdf") {
      const pdfMod: any = await import("pdf-parse");
      const data = await pdfMod(Buffer.from(buffer));
      rawText = data.text;
    } else if (fileType === "docx") {
      const mammoth = await import("mammoth");
      const result = await mammoth.extractRawText({ buffer: Buffer.from(buffer) });
      rawText = result.value;
    } else {
      rawText = new TextDecoder("utf-8").decode(buffer);
    }

    const parsed = parseResumeFromText(rawText);

    let aiData;
    try {
      aiData = await extractResumeWithAI(parsed);
    } catch {
      return NextResponse.json({
        id: null,
        message: "Resume parsed locally. AI extraction failed (API key may not be configured).",
        parsed: { rawText: rawText.substring(0, 2000), sections: parsed.sections, contactInfo: parsed.contactInfo },
        aiExtraction: null,
      });
    }

    const id = await saveResume({
      userId: userId || undefined, filename: file.name, fileType, rawText,
      parsedJson: JSON.stringify(aiData), name: aiData.name, email: aiData.email,
      phone: aiData.phone, skills: JSON.stringify(aiData.skills),
      experience: JSON.stringify(aiData.experience), education: JSON.stringify(aiData.education),
      certifications: JSON.stringify(aiData.certifications), projects: JSON.stringify(aiData.projects),
    });

    return NextResponse.json({
      id, message: "Resume processed successfully",
      parsed: { name: aiData.name, email: aiData.email, phone: aiData.phone, skills: aiData.skills,
        experience: aiData.experience, education: aiData.education, certifications: aiData.certifications,
        projects: aiData.projects, summary: aiData.summary },
      rawTextLength: rawText.length,
    });
  } catch (error) {
    console.error("Resume upload error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to process resume" },
      { status: 500 }
    );
  }
}
