import bcrypt from "bcryptjs";
import { Router } from "express";
import rateLimit from "express-rate-limit";
import { z } from "zod";
import { getPrisma } from "../lib/prisma";
import {
  generateSessionToken,
  hashIp,
  hashToken,
  isAllowedOrigin,
  SESSION_COOKIE_NAME,
  SESSION_TTL_MS,
} from "../lib/security";
import { requireAdmin, type AuthenticatedRequest } from "../middleware/auth";

export const authRouter = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 8,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many login attempts. Try again in 15 minutes." },
});

const loginSchema = z.object({
  email: z.string().trim().max(120).pipe(z.email()),
  password: z.string().min(8).max(128),
});

authRouter.post("/login", loginLimiter, async (req, res) => {
  if (!isAllowedOrigin(req)) {
    res.status(403).json({ error: "Origin not permitted." });
    return;
  }

  const prisma = getPrisma();
  if (!prisma) {
    res.status(503).json({
      error: "Admin authentication requires PostgreSQL (DATABASE_URL) to be configured.",
      code: "DB_UNCONFIGURED",
    });
    return;
  }

  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Valid email and password are required." });
    return;
  }

  const email = parsed.data.email.toLowerCase();
  const user = await prisma.adminUser.findUnique({ where: { email } });
  if (!user) {
    res.status(401).json({ error: "Invalid credentials." });
    return;
  }

  const valid = await bcrypt.compare(parsed.data.password, user.passwordHash);
  if (!valid) {
    res.status(401).json({ error: "Invalid credentials." });
    return;
  }

  const rawToken = generateSessionToken();
  const tokenHash = hashToken(rawToken);
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);

  await prisma.session.create({
    data: {
      tokenHash,
      userId: user.id,
      expiresAt,
      userAgent: req.get("user-agent")?.slice(0, 200) ?? null,
      ipHash: hashIp(req.ip),
    },
  });

  res.cookie(SESSION_COOKIE_NAME, rawToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    expires: expiresAt,
    path: "/",
  });

  res.json({
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    },
  });
});

authRouter.get("/me", requireAdmin, (req: AuthenticatedRequest, res) => {
  res.json({ user: req.adminUser });
});

authRouter.post("/logout", requireAdmin, async (req: AuthenticatedRequest, res) => {
  const prisma = getPrisma();
  if (prisma && req.sessionId) {
    await prisma.session.delete({ where: { id: req.sessionId } }).catch(() => {});
  }

  res.clearCookie(SESSION_COOKIE_NAME, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });

  res.json({ ok: true });
});
