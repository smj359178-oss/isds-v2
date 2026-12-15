import { createHmac, timingSafeEqual } from "crypto";

/* ===========================================================================
   احراز هویت سمت سرور پنل ادمین — Server-Side HttpOnly Session Utility
   توکن با امضای HMAC-SHA256 روی سرور تولید و در کوکی HttpOnly ذخیره می‌شود؛
   در صورت تنظیم BACKEND_API_URL، احراز هویت به سرویس NestJS/PostgreSQL سپرده می‌شود.
   =========================================================================== */

export const ADMIN_COOKIE_NAME = "isds_admin_session";
const SESSION_TTL_SECONDS = 8 * 60 * 60;

export interface AdminSessionPayload {
  email: string;
  name: string;
  role: string;
  exp: number;
}

function getSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.JWT_SECRET ||
    "isds-dev-session-secret-set-in-env-for-production"
  );
}

function b64url(input: string | Buffer): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

function b64urlDecode(input: string): string {
  const padded = input.replace(/-/g, "+").replace(/_/g, "/");
  const pad = (4 - (padded.length % 4)) % 4;
  return Buffer.from(padded + "=".repeat(pad), "base64").toString("utf8");
}

export function signAdminSession(
  user: Omit<AdminSessionPayload, "exp">
): string {
  const payload: AdminSessionPayload = {
    ...user,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const body = b64url(JSON.stringify(payload));
  const sig = b64url(createHmac("sha256", getSecret()).update(body).digest());
  return `${body}.${sig}`;
}

export function verifyAdminSession(token: string | undefined): AdminSessionPayload | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [body, sig] = parts;
  const expected = b64url(createHmac("sha256", getSecret()).update(body).digest());
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(b64urlDecode(body)) as AdminSessionPayload;
    if (!parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function verifyServerCredentials(email: string, password: string): boolean {
  const expectedEmail = (
    process.env.ADMIN_EMAIL || "marketing@isds-sharif.ir"
  )
    .trim()
    .toLowerCase();
  const expectedPassword = process.env.ADMIN_PASSWORD || "ISDS@1405";

  const emailBuf = Buffer.from(email.trim().toLowerCase());
  const expEmailBuf = Buffer.from(expectedEmail);
  const passBuf = Buffer.from(password);
  const expPassBuf = Buffer.from(expectedPassword);

  const emailOk =
    emailBuf.length === expEmailBuf.length && timingSafeEqual(emailBuf, expEmailBuf);
  const passOk =
    passBuf.length === expPassBuf.length && timingSafeEqual(passBuf, expPassBuf);
  return emailOk && passOk;
}
