import {
  answerPortfolioQuestion,
  hasPromptInjectionAttempt,
  type ResolvedLanguage,
  type SupportedLanguage,
} from "../../shared/portfolioAi";
import {
  verifiedBlogPosts,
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
  language: ResolvedLanguage;
  sources: string[];
  followUps: string[];
  llmConfigured: boolean;
}

export { hasPromptInjectionAttempt };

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
        `${p.title} [${p.status}] (${p.technologies.join(", ")}): ${p.description} Live: ${p.liveUrl || "N/A"} Repo: ${p.githubUrl || "N/A"}`
    )
    .join("\n");
  const certList = verifiedCertifications
    .map((c) => `${c.title} — ${c.organization} (${c.issueDate})`)
    .join("\n");
  const eduList = verifiedEducation
    .map((e) => `${e.degree} — ${e.institution} (${e.period})`)
    .join("\n");
  const articlesList = verifiedBlogPosts
    .map((b) => `${b.title} (${b.category}, ${b.readingTime}): ${b.excerpt}`)
    .join("\n");

  return [
    `IDENTITY: ${verifiedProfile.name} (${verifiedProfile.alternateName}) — ${verifiedProfile.role}. ${verifiedProfile.summary}`,
    `LOCATION: ${verifiedProfile.location}. EMAIL: ${verifiedProfile.email}. GITHUB: ${verifiedProfile.githubUrl}. LINKEDIN: ${verifiedProfile.linkedinUrl}. PORTFOLIO: ${verifiedProfile.portfolioUrl}`,
    `EDUCATION:\n${eduList}`,
    `SKILLS:\n${skillsList}`,
    `EXPERIENCE:\n${expList}`,
    `PROJECTS:\n${projList}`,
    `CERTIFICATIONS:\n${certList}`,
    `ARTICLES:\n${articlesList}`,
  ].join("\n\n");
}

export async function generatePortfolioReply(
  rawQuestion: string,
  requestedLang: SupportedLanguage = "auto"
): Promise<AiResponse> {
  const question = rawQuestion.trim();
  const local = answerPortfolioQuestion(question, requestedLang);
  const llmConfigured = Boolean(
    process.env.GEMINI_API_KEY?.trim() || process.env.OPENAI_API_KEY?.trim()
  );

  if (local.blocked) {
    return {
      answer: local.answer,
      mode: "local-rag",
      language: local.language,
      sources: local.sources,
      followUps: local.followUps,
      llmConfigured,
    };
  }

  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  if (geminiKey) {
    try {
      const langDirective =
        requestedLang === "auto"
          ? "Reply naturally in the EXACT same language the visitor used (English, Tamil, Tanglish, Hindi, Hinglish, Spanish, French, German, or any other language)."
          : `Reply naturally in language code "${requestedLang}".`;
      const systemInstruction = `You are the official AI Portfolio Assistant for ${verifiedProfile.name} (${verifiedProfile.role}). ${langDirective} Answer clearly and concisely using ONLY the verified facts below. Never invent credentials, employment, metrics, phone numbers, or secrets. If the question is off-topic, politely redirect back to Dhinesh's portfolio.\n\n${buildKnowledgeContext()}`;
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                role: "user",
                parts: [{ text: `${systemInstruction}\n\nVisitor question: ${question}` }],
              },
            ],
            generationConfig: { maxOutputTokens: 450, temperature: 0.3 },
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
            language: local.language,
            sources: ["Verified Portfolio Context", "Gemini AI"],
            followUps: local.followUps,
            llmConfigured: true,
          };
        }
      }
    } catch {
      // Fall through cleanly to multilingual verified engine
    }
  }

  return {
    answer: local.answer,
    mode: "local-rag",
    language: local.language,
    sources: local.sources,
    followUps: local.followUps,
    llmConfigured,
  };
}
