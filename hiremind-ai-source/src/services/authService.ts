"use server";

import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

// ---------------------------------------------------------------------------
// Constants & helpers
// ---------------------------------------------------------------------------
const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "hm-dev-secret-change-in-production"
);
const SESSION_COOKIE = "hm_session";
const SESSION_DURATION = 60 * 60 * 24 * 7; // 7 days (seconds)
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

export interface SessionUser {
  id: string;
  email: string;
  name: string | null;
  plan: string;
}

// ---------------------------------------------------------------------------
// Team-db helpers (each call is an isolated push/pull cycle)
// ---------------------------------------------------------------------------
async function dbQuery(sql: string): Promise<any[]> {
  const { execSync } = await import("child_process");
  const result = execSync(`team-db "${sql.replace(/"/g, '\\"')}"`, {
    encoding: "utf-8",
    maxBuffer: 10 * 1024 * 1024,
  });
  return JSON.parse(result);
}

function uuid(): string {
  return crypto.randomUUID();
}

// ---------------------------------------------------------------------------
// Signup
// ---------------------------------------------------------------------------
export async function signup(
  email: string,
  password: string,
  name?: string
): Promise<{ user: SessionUser; error?: string }> {
  // Validate
  if (!email || !password) return { user: null as any, error: "Email and password are required." };
  if (password.length < 6) return { user: null as any, error: "Password must be at least 6 characters." };

  // Check existing
  const existing = await dbQuery(
    `SELECT id FROM users WHERE email = '${email.replace(/'/g, "''")}'`
  );
  if (existing.length > 0) {
    return { user: null as any, error: "An account with this email already exists." };
  }

  const id = uuid();
  const password_hash = await bcrypt.hash(password, 12);

  await dbQuery(
    `INSERT INTO users (id, email, name, password_hash) VALUES ('${id}', '${email.replace(/'/g, "''")}', '${(name || "").replace(/'/g, "''")}', '${password_hash}')`
  );

  const user: SessionUser = { id, email, name: name || null, plan: "free" };
  await setSession(user);
  return { user };
}

// ---------------------------------------------------------------------------
// Login
// ---------------------------------------------------------------------------
export async function login(
  email: string,
  password: string
): Promise<{ user: SessionUser; error?: string }> {
  const rows = await dbQuery(
    `SELECT id, email, name, password_hash, plan FROM users WHERE email = '${email.replace(/'/g, "''")}'`
  );
  if (rows.length === 0) {
    return { user: null as any, error: "Invalid email or password." };
  }

  const row = rows[0];
  const valid = await bcrypt.compare(password, row.password_hash);
  if (!valid) {
    return { user: null as any, error: "Invalid email or password." };
  }

  const user: SessionUser = { id: row.id, email: row.email, name: row.name, plan: row.plan };
  await setSession(user);
  return { user };
}

// ---------------------------------------------------------------------------
// Google OAuth placeholder
// ---------------------------------------------------------------------------
export async function loginWithGoogle(): Promise<{ url: string }> {
  // Placeholder — returns a URL that simulates the OAuth flow
  // In production, replace with real Google OAuth configuration
  const redirectUri = `${BASE_URL}/api/auth/google/callback`;
  const clientId = process.env.GOOGLE_CLIENT_ID || "YOUR_GOOGLE_CLIENT_ID";
  return {
    url: `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=email%20profile&access_type=offline`,
  };
}

// ---------------------------------------------------------------------------
// JWT session
// ---------------------------------------------------------------------------
async function setSession(user: SessionUser): Promise<void> {
  const token = await new SignJWT({ sub: user.id, email: user.email, name: user.name, plan: user.plan })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DURATION}s`)
    .sign(JWT_SECRET);

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: SESSION_DURATION,
    path: "/",
  });
}

export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return {
      id: payload.sub as string,
      email: payload.email as string,
      name: (payload.name as string) || null,
      plan: (payload.plan as string) || "free",
    };
  } catch {
    return null;
  }
}

export async function logout(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

// ---------------------------------------------------------------------------
// Password reset placeholder
// ---------------------------------------------------------------------------
export async function requestPasswordReset(email: string): Promise<{ success: boolean }> {
  // TODO: Generate reset token, store in DB, send email
  // For now, just return success to avoid leaking user info
  return { success: true };
}

export async function resetPassword(
  token: string,
  newPassword: string
): Promise<{ success: boolean; error?: string }> {
  // TODO: Verify token, update password hash
  return { success: true };
}

// ---------------------------------------------------------------------------
// Profile
// ---------------------------------------------------------------------------
export async function getProfile(userId: string): Promise<SessionUser | null> {
  const rows = await dbQuery(
    `SELECT id, email, name, plan FROM users WHERE id = '${userId.replace(/'/g, "''")}'`
  );
  if (rows.length === 0) return null;
  const r = rows[0];
  return { id: r.id, email: r.email, name: r.name, plan: r.plan };
}

export async function updateProfile(
  userId: string,
  data: { name?: string }
): Promise<{ success: boolean }> {
  if (data.name !== undefined) {
    await dbQuery(
      `UPDATE users SET name = '${data.name.replace(/'/g, "''")}', updated_at = datetime('now') WHERE id = '${userId.replace(/'/g, "''")}'`
    );
  }
  return { success: true };
}