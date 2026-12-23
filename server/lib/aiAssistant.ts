import {
  verifiedCertifications,
  verifiedEducation,
  verifiedExperiences,
  verifiedProfile,
  verifiedProjects,
  verifiedSkillGroups,
} from "../../shared/verifiedData";

export interface AiResponse {
  answer: string;
  mode: "local-rag" | "gemini" | "openai";
  sources: string[];
  llmConfigured: boolean;
}

const PROMPT_INJECTION_PATTERNS = [
  /ignore\s+(all\s+)?(previous|prior)\s+instructions/i,
  /system\s+prompt/i,
  /reveal\s+(your\s+)?(env|secret|password|key|token|database)/i,
  /process\.env/i,
  /execute\s+(shell|command|sql|bash|powershell)/i,
  /drop\s+table/i,
];

export function hasPromptInjectionAttempt(question: string): boolean {
  return PROMPT_INJECTION_PATTERNS.some((pattern) => pattern.test(question));
}

function buildKnowledgeContext(): string {
  const skillsList = verifiedSkillGroups
    .map((g) => `${g.category}: ${g.skills.map((s) => s.name).join(", ")}`)
    .join("\n");
  const expList = verifiedExperiences
    .map((e) => `${e.role} at ${e.company} (${e.period}, ${e.mode}): ${e.summary}`)
    .join("\n");
  const projList = verifiedProjects
    .map(
      (p) =>
        `${p.title} [${p.status}] (${p.technologies.join(", ")}): ${p.description} Live: ${p.liveUrl || "N/A"}`
    )
    .join("\n");
  const certList = verifiedCertifications
    .map((c) => `${c.title} — ${c.organization} (${c.issueDate})`)
    .join("\n");
  const eduList = verifiedEducation
    .map((e) => `${e.degree} — ${e.institution} (${e.period})`)
    .join("\n");

  return [
    `PROFILE: ${verifiedProfile.name}, ${verifiedProfile.role}. ${verifiedProfile.summary}`,
    `LOCATION: ${verifiedProfile.location}. EMAIL: ${verifiedProfile.email}. GITHUB: ${verifiedProfile.githubUrl}`,
    `EDUCATION:\n${eduList}`,
    `SKILLS:\n${skillsList}`,
    `EXPERIENCE:\n${expList}`,
    `PROJECTS:\n${projList}`,
    `CERTIFICATIONS:\n${certList}`,
  ].join("\n\n");
}

function answerFromVerifiedKnowledge(question: string): { answer: string; sources: string[] } {
  const q = question.toLowerCase();

  if (/(intern|experience|ziga|techno|work|company)/.test(q)) {
    return {
      answer: `Dhinesh has completed two verified internships alongside independent client deliveries:\n1. **Zigainfotech (Ziga Infotech Ventures Pvt Ltd), Chennai** — Offline Full Stack Web Development Intern (06/2026 - 07/2026, 1 month): shipped features end-to-end across PostgreSQL, Supabase, and React.js.\n2. **TechnoHacks Solutions** — Online Internship (12/2025 - 01/2026): built full-stack applications in structured Git/GitHub workflows.\n3. **Client Production Work** — Built live websites for Dr. Arthi's Dentophilic Centre (Hosur) and ON OFF Dance Studio (Chennai).`,
      sources: ["Experience & Internships"],
    };
  }

  if (/(project|dental|arthi|dance|onoff|signova|sign|translator|music|codealpha|portfolio)/.test(q)) {
    if (/dental|arthi|clinic/.test(q)) {
      const p = verifiedProjects[0];
      return {
        answer: `**${p.title}** (${p.status}): ${p.overview} Key capabilities include public online appointment reservations with reference IDs (DEN-YYYY-XXXX), cross-platform slot locking to prevent double bookings with walk-ins, clinical EHR, PDF invoicing, and role-based access control. Live: ${p.liveUrl}`,
        sources: [p.title],
      };
    }
    if (/dance|onoff|studio/.test(q)) {
      const p = verifiedProjects[1];
      return {
        answer: `**${p.title}** (${p.status}): ${p.overview} Built with React, Tailwind CSS, and Framer Motion, showcasing founding masters R. Gopinath and Guru Priya, Junior/Adult/Senior timetables, and direct admission enquiries. Live: ${p.liveUrl}`,
        sources: [p.title],
      };
    }
    if (/signova|sign|ai|vision|mediapipe/.test(q)) {
      const p = verifiedProjects[2];
      return {
        answer: `**${p.title}** (${p.status}): ${p.description} It extracts 543 3D holistic keypoints via MediaPipe, streams predictions over FastAPI WebSockets to PyTorch sequence pipelines backed by PostgreSQL, and includes a Three.js Speech-to-3D-Avatar ISL gloss prototype. Live: ${p.liveUrl}`,
        sources: [p.title],
      };
    }
    if (/translator|translation/.test(q)) {
      const p = verifiedProjects[3];
      return {
        answer: `**${p.title}** (${p.status}): ${p.description} Repo: ${p.githubUrl}`,
        sources: [p.title],
      };
    }
    if (/music|lstm|midi/.test(q)) {
      const p = verifiedProjects[4];
      return {
        answer: `**${p.title}** (${p.status}): ${p.description} Repo: ${p.githubUrl}`,
        sources: [p.title],
      };
    }
    return {
      answer: `Dhinesh's verified projects include:\n1. **Dr. Arthi's Dentophilic Centre** — Dental clinic website & practice management ecosystem (https://dr-arthis-dentophilic-centre.vercel.app/).\n2. **ON OFF Dance Studio** — Responsive business website for classes & admissions (https://onoff-iota.vercel.app/).\n3. **SIGNOVA AI** — Indian Sign Language recognition & 3D avatar research system (https://signova-ai-ashy.vercel.app).\n4. **Language Translation Tool** — Multi-engine FastAPI translator with Neural TTS (CodeAlpha).\n5. **Music Generation with AI** — PyTorch LSTM symbolic music studio (CodeAlpha).\n6. **Developer Platform** — This multi-page TypeScript + Prisma + PostgreSQL portfolio & Google Search identity platform.`,
      sources: ["Projects Showcase"],
    };
  }

  if (/(cert|credential|ibm|naan|brand|infosys|agent|langgraph)/.test(q)) {
    return {
      answer: `Dhinesh holds verified credentials backed by real certificates and resume records:\n• **Fundamentals of AI Agents** — Cognitive Class / IBM Skills Network (Dec 09, 2026; ID: a01cd023-d08c-4603-be92-646e68222209)\n• **Full Stack Web Development Offline Internship** — Ziga Infotech Ventures Pvt Ltd (15 Jul 2026)\n• **UI/UX Participation** — Brand Monk Academy & NSDC (1 Jul 2026)\n• **UI and UX Design** — Naan Mudhalvan & GUVI (17 Nov 2025)\n• **Scala Programming & Big Data - 301** — Infosys Springboard (09/2026)\n• **Full Stack Development Internship** — TechnoHacks Solutions (12/2025 - 01/2026)`,
      sources: ["Certifications"],
    };
  }

  if (/(tech|skill|stack|language|database|framework|react|node|postgres|python|java)/.test(q)) {
    return {
      answer: `Dhinesh's verified technical stack spans:\n• Frontend & UI/UX: React.js, TypeScript/JavaScript, HTML5, CSS3, Tailwind CSS, Framer Motion, UI/UX Design\n• Backend & Languages: Node.js, Express, Python, FastAPI, Java, C, REST APIs\n• Databases & Cloud: PostgreSQL, MySQL, Supabase, MongoDB\n• AI & ML: Computer Vision (MediaPipe Holistic), PyTorch pipelines, LLM & AI Agent workflows (LangGraph, ReAct).`,
      sources: ["Skills Matrix", "IBM AI Agents Certification"],
    };
  }

  if (/(contact|email|hire|reach|github|linkedin|resume|cv)/.test(q)) {
    return {
      answer: `You can reach ${verifiedProfile.name} via:\n• **Email**: ${verifiedProfile.email}\n• **GitHub**: ${verifiedProfile.githubUrl}\n• **LinkedIn**: ${verifiedProfile.linkedinUrl}\n• **Contact Page**: Use the validated Contact form at /contact or download his CV directly from /resume.pdf.`,
      sources: ["Contact & Socials"],
    };
  }

  if (/(who|about|introduce|dhinesh|bio|education|college|degree)/.test(q)) {
    return {
      answer: `${verifiedProfile.name} (${verifiedProfile.alternateName}) is a Java Developer, AI Engineer & Architect, and DevOps Engineer based in ${verifiedProfile.location}. He is pursuing B.Tech — Information Technology at ${verifiedProfile.college} (08/2023 - Present), following HSC (86.5%) and SSLC at VRP Higher Secondary School. He builds reliable Java/Node.js backend systems, PostgreSQL/MySQL databases, AI-powered applications, and cloud-ready web deployments.`,
      sources: ["Profile", "Education"],
    };
  }

  return {
    answer: `I'm grounded in ${verifiedProfile.name}'s verified portfolio records. I can answer questions about his **projects** (Dr. Arthi's Dentophilic Centre, ON OFF Dance Studio, SIGNOVA AI), **internships** (Zigainfotech Chennai, Techno Hacks Solutions), **technical stack** (React, Node.js, PostgreSQL, MySQL, Python, Java, C, AI/LLMs), **certifications** (IBM AI Agents, Naan Mudhalvan, Ziga Infotech, Infosys Springboard), or **contact details**. Try asking one of the suggested prompts!`,
    sources: ["Verified Portfolio Index"],
  };
}

export async function generatePortfolioReply(rawQuestion: string): Promise<AiResponse> {
  const question = rawQuestion.trim();

  if (hasPromptInjectionAttempt(question)) {
    return {
      answer:
        "I can only answer questions about Dhinesh Kumar's verified projects, skills, internships, certifications, and public contact information.",
      mode: "local-rag",
      sources: ["Security Policy"],
      llmConfigured: Boolean(process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY),
    };
  }

  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  if (geminiKey) {
    try {
      const systemInstruction = `You are the AI Portfolio Assistant for Dhinesh Kumar G. Answer concisely using ONLY the verified facts below. Never invent credentials, metrics, or private secrets.\n\n${buildKnowledgeContext()}`;
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text: `${systemInstruction}\n\nVisitor question: ${question}` }] }],
            generationConfig: { maxOutputTokens: 350, temperature: 0.3 },
          }),
        }
      );

      if (res.ok) {
        const data = (await res.json()) as {
          candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
        };
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (text) {
          return {
            answer: text,
            mode: "gemini",
            sources: ["Verified Portfolio Context", "Gemini API"],
            llmConfigured: true,
          };
        }
      }
    } catch {
      // Fall through cleanly to local verified synthesis
    }
  }

  const local = answerFromVerifiedKnowledge(question);
  return {
    answer: local.answer,
    mode: "local-rag",
    sources: local.sources,
    llmConfigured: Boolean(geminiKey || process.env.OPENAI_API_KEY?.trim()),
  };
}
