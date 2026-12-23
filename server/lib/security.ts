import crypto from "node:crypto";
import type { Request } from "express";

export const SESSION_COOKIE_NAME = "dk_admin_session";
export const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

export function generateSessionToken(): string {
  return crypto.randomBytes(32).toString("hex");
}

export function hashToken(rawToken: string): string {
  const secret = process.env.SESSION_SECRET?.trim() || "dev-ephemeral-session-salt";
  return crypto.createHmac("sha256", secret).update(rawToken).digest("hex");
}

export function hashIp(ip: string | undefined): string {
  if (!ip) return "unknown";
  return crypto.createHash("sha256").update(ip).digest("hex").slice(0, 16);
}

export function sanitizePlainText(input: string): string {
  return Array.from(input, (ch) => {
    const code = ch.charCodeAt(0);
    if (code <= 31 || code === 127) return " ";
    if (ch === "<" || ch === ">") return "";
    return ch;
  })
    .join("")
    .trim();
}

export function isAllowedOrigin(req: Request): boolean {
  const origin = req.headers.origin;
  if (!origin) return true; // Same-origin or non-browser client; cookie SameSite still enforces browser safety
  const configured = (process.env.CORS_ORIGIN || "http://localhost:5173")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  const hostOrigin = req.headers.host ? `${req.protocol}://${req.headers.host}` : "";
  return configured.includes(origin) || (Boolean(hostOrigin) && origin === hostOrigin);
}
