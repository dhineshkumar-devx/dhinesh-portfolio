import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import {
  verifiedBlogPosts,
  verifiedCertifications,
  verifiedExperiences,
  verifiedProfile,
  verifiedProjects,
} from "../shared/verifiedData";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD?.trim();

  if (adminEmail && adminPassword) {
    if (adminPassword.length < 12) {
      throw new Error("ADMIN_PASSWORD must be at least 12 characters long before seeding.");
    }
    const passwordHash = await bcrypt.hash(adminPassword, 12);
    await prisma.adminUser.upsert({
      where: { email: adminEmail },
      update: { name: verifiedProfile.name, passwordHash, role: "ADMIN" },
      create: {
        email: adminEmail,
        name: verifiedProfile.name,
        passwordHash,
        role: "ADMIN",
      },
    });
    console.log(`Seeded admin user: ${adminEmail}`);
  } else {
    console.log("Skipped AdminUser seed (set ADMIN_EMAIL and ADMIN_PASSWORD in .env to create admin).");
  }

  await prisma.siteProfile.upsert({
    where: { id: "primary" },
    update: {
      name: verifiedProfile.name,
      shortName: verifiedProfile.shortName,
      role: verifiedProfile.role,
      headline: verifiedProfile.headline,
      subheadline: verifiedProfile.subheadline,
      email: verifiedProfile.email,
      location: verifiedProfile.location,
      degree: verifiedProfile.degree,
      college: verifiedProfile.college,
      githubUrl: verifiedProfile.githubUrl,
      linkedinUrl: verifiedProfile.linkedinUrl,
      portfolioUrl: verifiedProfile.portfolioUrl,
      resumeUrl: verifiedProfile.resumeUrl,
      availableForWork: verifiedProfile.availableForWork,
    },
    create: {
      id: "primary",
      name: verifiedProfile.name,
      shortName: verifiedProfile.shortName,
      role: verifiedProfile.role,
      headline: verifiedProfile.headline,
      subheadline: verifiedProfile.subheadline,
      email: verifiedProfile.email,
      location: verifiedProfile.location,
      degree: verifiedProfile.degree,
      college: verifiedProfile.college,
      githubUrl: verifiedProfile.githubUrl,
      linkedinUrl: verifiedProfile.linkedinUrl,
      portfolioUrl: verifiedProfile.portfolioUrl,
      resumeUrl: verifiedProfile.resumeUrl,
      availableForWork: verifiedProfile.availableForWork,
    },
  });

  for (const project of verifiedProjects) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: { ...project },
      create: { ...project },
    });
  }

  for (const post of verifiedBlogPosts) {
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        category: post.category,
        tags: post.tags,
        readingTime: post.readingTime,
        published: true,
        publishedAt: new Date(post.publishedAt),
      },
      create: {
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        category: post.category,
        tags: post.tags,
        readingTime: post.readingTime,
        published: true,
        publishedAt: new Date(post.publishedAt),
      },
    });
  }

  for (const exp of verifiedExperiences) {
    await prisma.experience.upsert({
      where: { id: exp.id },
      update: {
        year: exp.year,
        period: exp.period,
        role: exp.role,
        company: exp.company,
        location: exp.location,
        mode: exp.mode,
        duration: exp.duration,
        summary: exp.summary,
        highlights: exp.highlights,
        technologies: exp.technologies,
        image: exp.image ?? "",
        logo: exp.logo ?? "",
        sortOrder: exp.sortOrder,
      },
      create: {
        id: exp.id,
        year: exp.year,
        period: exp.period,
        role: exp.role,
        company: exp.company,
        location: exp.location,
        mode: exp.mode,
        duration: exp.duration,
        summary: exp.summary,
        highlights: exp.highlights,
        technologies: exp.technologies,
        image: exp.image ?? "",
        logo: exp.logo ?? "",
        sortOrder: exp.sortOrder,
      },
    });
  }

  for (const cert of verifiedCertifications) {
    await prisma.certification.upsert({
      where: { id: cert.id },
      update: {
        title: cert.title,
        organization: cert.organization,
        issueDate: cert.issueDate,
        year: cert.year,
        credentialId: cert.credentialId,
        verifyUrl: cert.verifyUrl,
        image: cert.image,
        category: cert.category,
        skills: cert.skills,
        sortOrder: cert.sortOrder,
      },
      create: {
        id: cert.id,
        title: cert.title,
        organization: cert.organization,
        issueDate: cert.issueDate,
        year: cert.year,
        credentialId: cert.credentialId,
        verifyUrl: cert.verifyUrl,
        image: cert.image,
        category: cert.category,
        skills: cert.skills,
        sortOrder: cert.sortOrder,
      },
    });
  }

  console.log("Seeded verified portfolio data successfully.");
}

main()
  .catch((error) => {
    console.error("Seed error:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
