/**
 * Database helper for storing and retrieving resume/JD data via team-db.
 */

import { randomUUID } from "crypto";

async function dbQuery(sql: string): Promise<any[]> {
  const { execSync } = await import("child_process");
  const result = execSync(`team-db "${sql.replace(/"/g, '\\"')}"`, {
    encoding: "utf-8",
    maxBuffer: 10 * 1024 * 1024,
  });
  return JSON.parse(result);
}

function escape(val: string): string {
  return val.replace(/'/g, "''");
}

// ---------------------------------------------------------------------------
// Resumes
// ---------------------------------------------------------------------------
export interface ResumeRecord {
  id: string;
  userId?: string;
  filename: string;
  fileType: string;
  rawText: string;
  parsedJson: string;
  name?: string;
  email?: string;
  phone?: string;
  skills?: string;
  experience?: string;
  education?: string;
  certifications?: string;
  projects?: string;
}

export async function saveResume(data: Omit<ResumeRecord, "id">): Promise<string> {
  const id = randomUUID();
  await dbQuery(
    `INSERT INTO resumes (id, user_id, filename, file_type, raw_text, parsed_json, name, email, phone, skills, experience, education, certifications, projects) VALUES ('${id}', '${escape(data.userId || "")}', '${escape(data.filename)}', '${escape(data.fileType)}', '${escape(data.rawText)}', '${escape(data.parsedJson)}', '${escape(data.name || "")}', '${escape(data.email || "")}', '${escape(data.phone || "")}', '${escape(data.skills || "")}', '${escape(data.experience || "")}', '${escape(data.education || "")}', '${escape(data.certifications || "")}', '${escape(data.projects || "")}')`
  );
  return id;
}

export async function getResume(id: string): Promise<ResumeRecord | null> {
  const rows = await dbQuery(`SELECT * FROM resumes WHERE id = '${escape(id)}'`);
  if (rows.length === 0) return null;
  return rows[0] as ResumeRecord;
}

export async function listResumes(userId?: string): Promise<ResumeRecord[]> {
  if (userId) {
    return dbQuery(`SELECT id, filename, file_type, created_at FROM resumes WHERE user_id = '${escape(userId)}' ORDER BY created_at DESC`);
  }
  return dbQuery(`SELECT id, filename, file_type, created_at FROM resumes ORDER BY created_at DESC`);
}

// ---------------------------------------------------------------------------
// Job Descriptions
// ---------------------------------------------------------------------------
export interface JDRecord {
  id: string;
  userId?: string;
  title: string;
  company: string;
  rawText: string;
  parsedJson: string;
  requiredSkills?: string;
  experienceLevel?: string;
  tools?: string;
  keywords?: string;
}

export async function saveJobDescription(data: Omit<JDRecord, "id">): Promise<string> {
  const id = randomUUID();
  await dbQuery(
    `INSERT INTO job_descriptions (id, user_id, title, company, raw_text, parsed_json, required_skills, experience_level, tools, keywords) VALUES ('${id}', '${escape(data.userId || "")}', '${escape(data.title)}', '${escape(data.company)}', '${escape(data.rawText)}', '${escape(data.parsedJson)}', '${escape(data.requiredSkills || "")}', '${escape(data.experienceLevel || "")}', '${escape(data.tools || "")}', '${escape(data.keywords || "")}')`
  );
  return id;
}

export async function getJobDescription(id: string): Promise<JDRecord | null> {
  const rows = await dbQuery(`SELECT * FROM job_descriptions WHERE id = '${escape(id)}'`);
  if (rows.length === 0) return null;
  return rows[0] as JDRecord;
}

export async function listJobDescriptions(userId?: string): Promise<JDRecord[]> {
  if (userId) {
    return dbQuery(`SELECT id, title, company, created_at FROM job_descriptions WHERE user_id = '${escape(userId)}' ORDER BY created_at DESC`);
  }
  return dbQuery(`SELECT id, title, company, created_at FROM job_descriptions ORDER BY created_at DESC`);
}