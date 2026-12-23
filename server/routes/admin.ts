import { Router } from "express";
import { z } from "zod";
import { getPrisma } from "../lib/prisma";
import { sanitizePlainText } from "../lib/security";
import { requireAdmin } from "../middleware/auth";

export const adminRouter = Router();

adminRouter.use(requireAdmin);

const projectInputSchema = z.object({
  slug: z.string().trim().min(2).max(80).regex(/^[a-z0-9-]+$/),
  title: z.string().trim().min(2).max(120),
  tagline: z.string().trim().min(2).max(200),
  description: z.string().trim().min(10).max(1000),
  overview: z.string().trim().min(10).max(2000),
  problemStatement: z.string().trim().min(5).max(1000),
  solution: z.string().trim().min(5).max(1000),
  objectives: z.array(z.string().trim().min(1).max(300)).max(20).default([]),
  architecture: z.string().trim().min(5).max(1200),
  challenges: z.array(z.string().trim().min(1).max(300)).max(20).default([]),
  contribution: z.string().trim().min(5).max(1000),
  technologies: z.array(z.string().trim().min(1).max(80)).min(1).max(30),
  features: z.array(z.string().trim().min(1).max(200)).max(25).default([]),
  image: z.string().trim().min(1).max(300),
  gallery: z.array(z.string().trim().min(1).max(300)).max(20).default([]),
  liveUrl: z.string().trim().max(300).default(""),
  githubUrl: z.string().trim().max(300).default(""),
  status: z.string().trim().min(2).max(80),
  category: z.string().trim().min(2).max(60),
  featured: z.boolean().default(false),
  sortOrder: z.number().int().min(0).max(1000).default(0),
});

const blogInputSchema = z.object({
  slug: z.string().trim().min(2).max(120).regex(/^[a-z0-9-]+$/),
  title: z.string().trim().min(4).max(160),
  excerpt: z.string().trim().min(10).max(400),
  content: z.string().trim().min(20).max(20000),
  category: z.string().trim().min(2).max(60),
  tags: z.array(z.string().trim().min(1).max(60)).max(15).default([]),
  readingTime: z.string().trim().min(2).max(40).default("4 min read"),
  published: z.boolean().default(true),
});

const enquiryStatusSchema = z.object({
  status: z.enum(["NEW", "READ", "REPLIED", "ARCHIVED"]),
});

const profileInputSchema = z.object({
  headline: z.string().trim().min(5).max(200),
  subheadline: z.string().trim().min(10).max(400),
  availableForWork: z.boolean(),
});

const experienceInputSchema = z.object({
  year: z.string().trim().min(4).max(20),
  period: z.string().trim().min(4).max(40),
  role: z.string().trim().min(2).max(120),
  company: z.string().trim().min(2).max(120),
  location: z.string().trim().max(100).default(""),
  mode: z.string().trim().min(2).max(80),
  duration: z.string().trim().max(60).default(""),
  summary: z.string().trim().min(10).max(1000),
  highlights: z.array(z.string().trim().min(1).max(300)).max(20).default([]),
  technologies: z.array(z.string().trim().min(1).max(80)).max(30).default([]),
  image: z.string().trim().max(300).default(""),
  logo: z.string().trim().max(300).default(""),
  sortOrder: z.number().int().min(0).max(1000).default(0),
});

const certificationInputSchema = z.object({
  title: z.string().trim().min(2).max(160),
  organization: z.string().trim().min(2).max(160),
  issueDate: z.string().trim().min(2).max(60),
  year: z.string().trim().min(4).max(10),
  credentialId: z.string().trim().max(120).default(""),
  verifyUrl: z.string().trim().max(300).default(""),
  image: z.string().trim().max(300).default(""),
  category: z.string().trim().min(2).max(60),
  skills: z.array(z.string().trim().min(1).max(80)).max(25).default([]),
  sortOrder: z.number().int().min(0).max(1000).default(0),
});

adminRouter.get("/overview", async (_req, res) => {
  const prisma = getPrisma()!;
  const [projects, posts, experiences, certifications, enquiries, unreadEnquiries] =
    await Promise.all([
      prisma.project.count(),
      prisma.blogPost.count(),
      prisma.experience.count(),
      prisma.certification.count(),
      prisma.contactEnquiry.count(),
      prisma.contactEnquiry.count({ where: { status: "NEW" } }),
    ]);

  res.json({
    counts: { projects, posts, experiences, certifications, enquiries, unreadEnquiries },
  });
});

adminRouter.get("/projects", async (_req, res) => {
  const prisma = getPrisma()!;
  const items = await prisma.project.findMany({ orderBy: { sortOrder: "asc" } });
  res.json({ items });
});

adminRouter.post("/projects", async (req, res) => {
  const parsed = projectInputSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || "Invalid project payload." });
    return;
  }
  const prisma = getPrisma()!;
  const created = await prisma.project.create({ data: parsed.data });
  res.status(201).json({ item: created });
});

adminRouter.delete("/projects/:id", async (req, res) => {
  const prisma = getPrisma()!;
  await prisma.project.delete({ where: { id: req.params.id } });
  res.json({ ok: true });
});

adminRouter.get("/posts", async (_req, res) => {
  const prisma = getPrisma()!;
  const items = await prisma.blogPost.findMany({ orderBy: { publishedAt: "desc" } });
  res.json({ items });
});

adminRouter.post("/posts", async (req, res) => {
  const parsed = blogInputSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || "Invalid blog post payload." });
    return;
  }
  const prisma = getPrisma()!;
  const created = await prisma.blogPost.create({
    data: {
      ...parsed.data,
      title: sanitizePlainText(parsed.data.title),
      excerpt: sanitizePlainText(parsed.data.excerpt),
    },
  });
  res.status(201).json({ item: created });
});

adminRouter.delete("/posts/:id", async (req, res) => {
  const prisma = getPrisma()!;
  await prisma.blogPost.delete({ where: { id: req.params.id } });
  res.json({ ok: true });
});

adminRouter.get("/enquiries", async (_req, res) => {
  const prisma = getPrisma()!;
  const items = await prisma.contactEnquiry.findMany({ orderBy: { createdAt: "desc" } });
  res.json({ items });
});

adminRouter.patch("/enquiries/:id", async (req, res) => {
  const parsed = enquiryStatusSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid status value." });
    return;
  }
  const prisma = getPrisma()!;
  const updated = await prisma.contactEnquiry.update({
    where: { id: req.params.id },
    data: { status: parsed.data.status },
  });
  res.json({ item: updated });
});

adminRouter.get("/experiences", async (_req, res) => {
  const prisma = getPrisma()!;
  const items = await prisma.experience.findMany({ orderBy: { sortOrder: "asc" } });
  res.json({ items });
});

adminRouter.post("/experiences", async (req, res) => {
  const parsed = experienceInputSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || "Invalid experience payload." });
    return;
  }
  const prisma = getPrisma()!;
  const created = await prisma.experience.create({ data: parsed.data });
  res.status(201).json({ item: created });
});

adminRouter.delete("/experiences/:id", async (req, res) => {
  const prisma = getPrisma()!;
  await prisma.experience.delete({ where: { id: req.params.id } });
  res.json({ ok: true });
});

adminRouter.get("/certifications", async (_req, res) => {
  const prisma = getPrisma()!;
  const items = await prisma.certification.findMany({ orderBy: { sortOrder: "asc" } });
  res.json({ items });
});

adminRouter.post("/certifications", async (req, res) => {
  const parsed = certificationInputSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || "Invalid certification payload." });
    return;
  }
  const prisma = getPrisma()!;
  const created = await prisma.certification.create({ data: parsed.data });
  res.status(201).json({ item: created });
});

adminRouter.delete("/certifications/:id", async (req, res) => {
  const prisma = getPrisma()!;
  await prisma.certification.delete({ where: { id: req.params.id } });
  res.json({ ok: true });
});

adminRouter.patch("/profile", async (req, res) => {
  const parsed = profileInputSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid profile payload." });
    return;
  }
  const prisma = getPrisma()!;
  const updated = await prisma.siteProfile.update({
    where: { id: "primary" },
    data: {
      headline: sanitizePlainText(parsed.data.headline),
      subheadline: sanitizePlainText(parsed.data.subheadline),
      availableForWork: parsed.data.availableForWork,
    },
  });
  res.json({ item: updated });
});

adminRouter.get("/experiences", async (_req, res) => {
  const prisma = getPrisma()!;
  const items = await prisma.experience.findMany({ orderBy: { sortOrder: "asc" } });
  res.json({ items });
});

adminRouter.post("/experiences", async (req, res) => {
  const parsed = experienceInputSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || "Invalid experience payload." });
    return;
  }
  const prisma = getPrisma()!;
  const created = await prisma.experience.create({ data: parsed.data });
  res.status(201).json({ item: created });
});

adminRouter.delete("/experiences/:id", async (req, res) => {
  const prisma = getPrisma()!;
  await prisma.experience.delete({ where: { id: req.params.id } });
  res.json({ ok: true });
});

adminRouter.get("/certifications", async (_req, res) => {
  const prisma = getPrisma()!;
  const items = await prisma.certification.findMany({ orderBy: { sortOrder: "asc" } });
  res.json({ items });
});

adminRouter.post("/certifications", async (req, res) => {
  const parsed = certificationInputSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message || "Invalid certification payload." });
    return;
  }
  const prisma = getPrisma()!;
  const created = await prisma.certification.create({ data: parsed.data });
  res.status(201).json({ item: created });
});

adminRouter.delete("/certifications/:id", async (req, res) => {
  const prisma = getPrisma()!;
  await prisma.certification.delete({ where: { id: req.params.id } });
  res.json({ ok: true });
});
