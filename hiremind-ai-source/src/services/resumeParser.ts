/**
 * Resume Parser Service
 *
 * Extracts text from uploaded resumes (PDF, DOCX, TXT)
 * and parses structured sections (contact, experience, education, skills).
 */

export interface ParsedResume {
  rawText: string;
  sections: ResumeSection[];
  contactInfo: {
    name?: string;
    email?: string;
    phone?: string;
    linkedin?: string;
    website?: string;
  };
}

export interface ResumeSection {
  heading: string;
  content: string;
  items: string[];
}

/**
 * Parse a resume from a File object.
 * Supports PDF, DOCX, and TXT files.
 */
export async function parseResumeFile(file: File): Promise<ParsedResume> {
  const fileType = file.name.split(".").pop()?.toLowerCase() || "";
  const buffer = await file.arrayBuffer();
  const rawText = await extractText(buffer, fileType);

  const parsed: ParsedResume = {
    rawText,
    sections: extractSections(rawText),
    contactInfo: extractContactInfo(rawText),
  };

  return parsed;
}

/**
 * Parse a resume from raw text (when file is already processed server-side).
 */
export function parseResumeFromText(rawText: string): ParsedResume {
  return {
    rawText,
    sections: extractSections(rawText),
    contactInfo: extractContactInfo(rawText),
  };
}

// ---------------------------------------------------------------------------
// Internal helpers
// ---------------------------------------------------------------------------

async function extractText(buffer: ArrayBuffer, fileType: string): Promise<string> {
  switch (fileType) {
    case "pdf":
      return extractPDFText(buffer);
    case "docx":
      return extractDOCXText(buffer);
    case "txt":
    default:
      return new TextDecoder("utf-8").decode(buffer);
  }
}

async function extractPDFText(buffer: ArrayBuffer): Promise<string> {
  try {
    const pdfParseMod = await import("pdf-parse");
    const pdfParse = pdfParseMod.default || pdfParseMod;
    const data = await pdfParse(Buffer.from(buffer));
    return data.text;
  } catch (err) {
    console.error("PDF parsing error:", err);
    return `[PDF Parsing Error: ${err instanceof Error ? err.message : "Unknown"}]`;
  }
}

async function extractDOCXText(buffer: ArrayBuffer): Promise<string> {
  try {
    const mammoth = await import("mammoth");
    const result = await mammoth.extractRawText({ buffer: Buffer.from(buffer) });
    return result.value;
  } catch (err) {
    console.error("DOCX parsing error:", err);
    return `[DOCX Parsing Error: ${err instanceof Error ? err.message : "Unknown"}]`;
  }
}

const SECTION_HEADINGS = [
  /(?:education|academic|qualifications)/i,
  /(?:experience|work\s*experience|employment|professional\s*experience)/i,
  /(?:skills|technical\s*skills|core\s*competencies|expertise)/i,
  /(?:certifications|certificates|licenses)/i,
  /(?:projects|personal\s*projects|open\s*source)/i,
  /(?:summary|professional\s*summary|objective|profile)/i,
  /(?:publications|research|papers)/i,
  /(?:languages)/i,
  /(?:references)/i,
  /(?:volunteer|volunteering)/i,
  /(?:awards|honors|achievements)/i,
];

function extractSections(text: string): ResumeSection[] {
  const lines = text.split("\n");
  const sections: ResumeSection[] = [];
  let currentHeading = "Header";
  let currentContent: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    const match = SECTION_HEADINGS.find((re) => re.test(trimmed));

    if (match) {
      if (currentContent.length > 0) {
        sections.push({
          heading: currentHeading,
          content: currentContent.join("\n").trim(),
          items: extractBulletItems(currentContent.join("\n")),
        });
      }
      currentHeading = trimmed;
      currentContent = [];
    } else {
      currentContent.push(line);
    }
  }

  // Push last section
  if (currentContent.length > 0) {
    sections.push({
      heading: currentHeading,
      content: currentContent.join("\n").trim(),
      items: extractBulletItems(currentContent.join("\n")),
    });
  }

  return sections;
}

function extractBulletItems(text: string): string[] {
  return text
    .split("\n")
    .map((l) => l.replace(/^[\s•\-*‣▪▸→]+/, "").trim())
    .filter((l) => l.length > 10);
}

function extractContactInfo(text: string): ParsedResume["contactInfo"] {
  const emailMatch = text.match(/([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/);
  const phoneMatch = text.match(
    /(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/
  );
  const linkedinMatch = text.match(
    /linkedin\.com\/in\/[a-zA-Z0-9_-]+/i
  );
  const websiteMatch = text.match(
    /(?:https?:\/\/)?(?:www\.)?[a-zA-Z0-9-]+\.[a-zA-Z]{2,}(?:\/[^\s]*)?/
  );

  // Try to find name (first non-empty line at the top usually)
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  const name = lines.length > 0 && !lines[0].match(/@|http|\d{3}/) ? lines[0] : undefined;

  return {
    name,
    email: emailMatch?.[1],
    phone: phoneMatch?.[0],
    linkedin: linkedinMatch?.[0],
    website: websiteMatch?.[0],
  };
}

export function extractKeywords(text: string): string[] {
  // Extract likely skill keywords (capitalized words, tech terms)
  const words = text.split(/[\s,;()]+/);
  const keywords = new Set<string>();

  const techPatterns = [
    /\b(?:React|Angular|Vue|Node|Python|Java|TypeScript|JavaScript|Go|Rust|C\+\+|AWS|Docker|Kubernetes|SQL|NoSQL|GraphQL|REST|API|CSS|HTML|Git|Linux|Agile|Scrum)\b/gi,
    /\b[A-Z][a-z]+(?:\s[A-Z][a-z]+)*\b/g, // Proper nouns (tools, frameworks)
  ];

  for (const pattern of techPatterns) {
    const matches = text.match(pattern);
    if (matches) matches.forEach((m) => keywords.add(m));
  }

  return Array.from(keywords).filter((k) => k.length > 1);
}

export function detectFormattingIssues(text: string): string[] {
  const issues: string[] = [];
  if (text.includes("\t")) issues.push("Contains tab characters (may not parse well in some ATS)");
  if (text.split("\n").some((l) => l.length > 200)) issues.push("Some lines exceed 200 characters (may be truncated)");
  if ((text.match(/•|●|▪|→|‣/g)?.length || 0) > 20) issues.push("Uses non-standard bullet characters");
  return issues;
}
