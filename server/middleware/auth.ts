import type { NextFunction, Request, Response } from "express";
import { getPrisma } from "../lib/prisma";
import { hashToken, isAllowedOrigin, SESSION_COOKIE_NAME } from "../lib/security";

export interface AuthenticatedRequest extends Request {
  adminUser?: {
    id: string;
    email: string;
    name: string;
    role: string;
  };
  sessionId?: string;
}

export async function requireAdmin(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  if (!isAllowedOrigin(req)) {
    res.status(403).json({ error: "Origin not permitted." });
    return;
  }

  const prisma = getPrisma();
  if (!prisma) {
    res.status(503).json({
      error: "PostgreSQL database is not configured on this server.",
      code: "DB_UNCONFIGURED",
    });
    return;
  }

  const rawToken = req.cookies?.[SESSION_COOKIE_NAME];
  if (!rawToken || typeof rawToken !== "string") {
    res.status(401).json({ error: "Authentication required." });
    return;
  }

  const tokenHash = hashToken(rawToken);
  const session = await prisma.session.findUnique({
    where: { tokenHash },
    include: { user: true },
  });

  if (!session || session.expiresAt.getTime() <= Date.now()) {
    if (session) {
      await prisma.session.delete({ where: { id: session.id } }).catch(() => {});
    }
    res.clearCookie(SESSION_COOKIE_NAME, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
    });
    res.status(401).json({ error: "Session expired or invalid." });
    return;
  }

  if (session.user.role !== "ADMIN") {
    res.status(403).json({ error: "Insufficient permissions." });
    return;
  }

  req.adminUser = {
    id: session.user.id,
    email: session.user.email,
    name: session.user.name,
    role: session.user.role,
  };
  req.sessionId = session.id;
  next();
}
