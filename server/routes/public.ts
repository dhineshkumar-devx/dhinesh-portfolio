import { Router } from "express";
import rateLimit from "express-rate-limit";
import { z } from "zod";
import {
  verifiedBlogPosts,
  verifiedCertifications,
  verifiedEducation,
  verifiedExperiences,
  verifiedProfile,
  verifiedProjects,
  verifiedSkillGroups,
} from "../../shared/verifiedData";
import { generatePortfolioReply } from "../lib/aiAssistant";
import { getPrisma, isDatabaseConfigured } from "../lib/prisma";
import { hashIp, sanitizePlainText } from "../lib/security";

export const publicRouter = Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many enquiries submitted. Please wait 15 minutes and try again." },
});

const aiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Rate limit reached for AI Assistant. Please wait a minute." },
});

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80),
  email: z.string().trim().max(120).pipe(z.email("Please provide a valid email address")),
  subject: z.string().trim().min(3, "Subject must be at least 3 characters").max(140),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(2000),
  website: z.string().max(0).optional(), // Honeypot spam trap
});

const aiChatSchema = z.object({
  question: z.string().trim().min(2, "Please enter a question").max(400),
  language: z.enum(["auto", "en", "ta", "hi", "es", "fr", "de"]).optional(),
});

publicRouter.get("/health", async (_req, res) => {
  const prisma = getPrisma();
  let dbConnected = false;

  if (prisma) {
    try {
      await prisma.$queryRaw`SELECT 1`;
      dbConnected = true;
    } catch {
      dbConnected = false;
    }
  }

  res.json({
    status: "ok",
    databaseConfigured: isDatabaseConfigured(),
    databaseConnected: dbConnected,
    llmConfigured: Boolean(process.env.GEMINI_API_KEY?.trim() || process.env.OPENAI_API_KEY?.trim()),
    timestamp: new Date().toISOString(),
  });
});

publicRouter.get("/portfolio", async (_req, res) => {
  const prisma = getPrisma();
  if (prisma) {
    try {
      const [profile, projects, experiences, certifications, posts] = await Promise.all([
        prisma.siteProfile.findUnique({ where: { id: "primary" } }),
        prisma.project.findMany({ orderBy: { sortOrder: "asc" } }),
        prisma.experience.findMany({ orderBy: { sortOrder: "asc" } }),
        prisma.certification.findMany({ orderBy: { sortOrder: "asc" } }),
        prisma.blogPost.findMany({
          where: { published: true },
          orderBy: { publishedAt: "desc" },
        }),
      ]);

      res.json({
        source: "postgresql",
        profile: profile
          ? {
              ...verifiedProfile,
              ...profile,
              alternateName: verifiedProfile.alternateName,
            }
          : verifiedProfile,
        education: verifiedEducation,
        skillGroups: verifiedSkillGroups,
        projects: projects.length > 0 ? projects : verifiedProjects,
        experiences: experiences.length > 0 ? experiences : verifiedExperiences,
        certifications: certifications.length > 0 ? certifications : verifiedCertifications,
        blogPosts: posts.length > 0 ? posts : verifiedBlogPosts,
      });
      return;
    } catch {
      // Fall back to verified static dataset when DB is unreachable
    }
  }

  res.json({
    source: "verified-static",
    profile: verifiedProfile,
    education: verifiedEducation,
    skillGroups: verifiedSkillGroups,
    projects: verifiedProjects,
    experiences: verifiedExperiences,
    certifications: verifiedCertifications,
    blogPosts: verifiedBlogPosts,
  });
});

publicRouter.post("/contact", contactLimiter, async (req, res) => {
  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: parsed.error.issues[0]?.message || "Invalid contact form submission.",
      issues: z.flattenError(parsed.error).fieldErrors,
    });
    return;
  }

  const prisma = getPrisma();
  if (!prisma) {
    res.status(503).json({
      error:
        "Contact database storage is not connected yet (DATABASE_URL not configured). Please use direct email at dineshgopu2311@gmail.com.",
      code: "DB_UNCONFIGURED",
    });
    return;
  }

  try {
    const cleanName = sanitizePlainText(parsed.data.name);
    const cleanSubject = sanitizePlainText(parsed.data.subject);
    const cleanMessage = sanitizePlainText(parsed.data.message);

    const record = await prisma.contactEnquiry.create({
      data: {
        name: cleanName,
        email: parsed.data.email.toLowerCase(),
        subject: cleanSubject,
        message: cleanMessage,
        ipHash: hashIp(req.ip),
      },
      select: { id: true, createdAt: true },
    });

    res.status(201).json({
      ok: true,
      id: record.id,
      message: "Enquiry recorded securely. Dhinesh will respond via email.",
    });
  } catch {
    res.status(500).json({ error: "Unable to record your message right now." });
  }
});

publicRouter.post("/ai/chat", aiLimiter, async (req, res) => {
  const parsed = aiChatSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: parsed.error.issues[0]?.message || "Invalid question.",
    });
    return;
  }

  const cleanQuestion = sanitizePlainText(parsed.data.question);
  const reply = await generatePortfolioReply(cleanQuestion, parsed.data.language ?? "auto");
  res.json(reply);
});
