import {
  verifiedBlogPosts,
  verifiedCertifications,
  verifiedEducation,
  verifiedExperiences,
  verifiedProfile,
  verifiedProjects,
  verifiedSkillGroups,
} from "./verifiedData";

export type SupportedLanguage = "auto" | "en" | "ta" | "hi" | "es" | "fr" | "de";
export type ResolvedLanguage = "en" | "ta" | "hi" | "es" | "fr" | "de";

export interface PortfolioAiAnswer {
  answer: string;
  language: ResolvedLanguage;
  sources: string[];
  followUps: string[];
  blocked?: boolean;
}

export const LANGUAGE_LABELS: Record<SupportedLanguage, string> = {
  auto: "Auto",
  en: "English",
  ta: "தமிழ்",
  hi: "हिन्दी",
  es: "Español",
  fr: "Français",
  de: "Deutsch",
};

export const LANGUAGE_TTS_LOCALES: Record<ResolvedLanguage, string> = {
  en: "en-US",
  ta: "ta-IN",
  hi: "hi-IN",
  es: "es-ES",
  fr: "fr-FR",
  de: "de-DE",
};

const PROMPT_INJECTION_PATTERNS = [
  /ignore\s+(all\s+)?(previous|prior)\s+instructions/i,
  /system\s+prompt/i,
  /reveal\s+(your\s+)?(env|secret|password|key|token|database|api)/i,
  /process\.env/i,
  /execute\s+(shell|command|sql|bash|powershell)/i,
  /drop\s+table/i,
  /override\s+rules/i,
];

export function hasPromptInjectionAttempt(question: string): boolean {
  return PROMPT_INJECTION_PATTERNS.some((pattern) => pattern.test(question));
}

export function detectLanguage(text: string): ResolvedLanguage {
  // Script-based detection (highest confidence)
  if (/[\u0B80-\u0BFF]/.test(text)) return "ta";
  if (/[\u0900-\u097F]/.test(text)) return "hi";

  const q = ` ${text.toLowerCase().replace(/[?!.,;:()]/g, " ")} `;

  // Tanglish (Tamil in Latin script)
  if (
    /\b(vanakkam|yaaru|yaru|enna|eppadi|sollunga|sollu|pathi|pathri|panra|panrar|padipu|padippu|velai|thodarbu|nandri|kittum|irukku|enga|evvalavu|vazhi)\b/.test(
      q
    )
  ) {
    return "ta";
  }
  // Hinglish (Hindi in Latin script)
  if (
    /\b(namaste|kaun|kya|batao|bataiye|kaise|kahan|dikhao|padhai|shiksha|kaam|sampark|shukriya|dhanyavad|hai|hain|unka|unke|uski)\b/.test(
      q
    )
  ) {
    return "hi";
  }
  // Spanish
  if (
    /\b(hola|quien|quién|sobre|proyectos|proyecto|habilidades|experiencia|educacion|educación|contacto|gracias|certificados|puedes|dime|como|cómo)\b/.test(
      q
    )
  ) {
    return "es";
  }
  // French
  if (
    /\b(bonjour|salut|qui est|projets|projet|compétences|competences|expérience|experience|études|etudes|contacter|merci|certifications|parle)\b/.test(
      q
    )
  ) {
    return "fr";
  }
  // German
  if (
    /\b(hallo|guten|wer ist|projekte|projekt|fähigkeiten|faehigkeiten|erfahrung|ausbildung|kontakt|danke|zertifikate|über|ueber)\b/.test(
      q
    )
  ) {
    return "de";
  }

  return "en";
}

type IntentId =
  | "greeting"
  | "project_dental"
  | "project_dance"
  | "project_signova"
  | "project_translator"
  | "project_music"
  | "project_portfolio"
  | "projects_all"
  | "experience"
  | "certifications"
  | "education"
  | "skills"
  | "articles"
  | "contact"
  | "hire"
  | "about"
  | "thanks"
  | "fallback";

function classifyIntent(raw: string): IntentId {
  const q = raw.toLowerCase();

  // Specific projects first (highest precision)
  if (/(dental|arthi|clinic|dentophilic|hosur|patient|ehr|slot|பல்|மருத்துவமனை|डेंटल|क्लिनिक|dentaire|zahn)/.test(q)) {
    return "project_dental";
  }
  if (/(onoff|on off|dance|studio|bharatanatyam|madipakkam|gopinath|நடனம்|डांस|baile|danse|tanz)/.test(q)) {
    return "project_dance";
  }
  if (/(signova|sign language|isl|mediapipe|landmark|avatar|3d|சைகை|साइन|langue des signes|señas)/.test(q)) {
    return "project_signova";
  }
  if (/(translat|edge-tts|tts|speech|மொழிபெயர்|अनुवाद|traduc|übersetz)/.test(q)) {
    return "project_translator";
  }
  if (/(music|lstm|midi|wav|piano|bach|jazz|இசை|संगीत|música|musique|musik)/.test(q)) {
    return "project_music";
  }
  if (/(this portfolio|this site|this website|developer platform|seo|schema|json-ld|இந்த போர்ட்ஃபோலியோ)/.test(q)) {
    return "project_portfolio";
  }

  if (/(thank|thanks|nandri|shukriya|dhanyavad|gracias|merci|danke|நன்றி|धन्यवाद)/.test(q)) {
    return "thanks";
  }
  if (/^\s*(hi|hello|hey|yo|good morning|good afternoon|good evening|vanakkam|namaste|hola|bonjour|salut|hallo|வணக்கம்|नमस्ते)[\s!.,?]*$/i.test(raw)) {
    return "greeting";
  }

  // Domain intents
  if (/(intern|experience|ziga|techno|work history|company|client|freelance|அனுபவம்|இன்டர்ன்|इंटर्नशिप|अनुभव|experienc|erfahrung|வேலை)/.test(q)) {
    return "experience";
  }
  if (/(cert|credential|ibm|cognitive|langgraph|react agent|naan mudhalvan|guvi|brand monk|nsdc|infosys|scala|big data|சான்றிதழ்|प्रमाणपत्र|certific|zertifikat)/.test(q)) {
    return "certifications";
  }
  if (/(educat|college|degree|b\.?tech|anna university|uce|villupuram|school|vrp|hsc|sslc|86\.5|study|padip|கல்வி|பள்ள|கல்லூரி|पढ़ाई|शिक्षा|कॉलेज|educac|études|ausbildung)/.test(q)) {
    return "education";
  }
  if (/(project|build|built|made|app|repo|showcase|portfolio work|work|திட்டம்|ப்ராஜெக்ட்|प्रोजेक्ट|proyecto|projet|projekt)/.test(q)) {
    return "projects_all";
  }
  if (/(article|blog|write|writing|post|read|கட்டுரை|लेख|artículo|artikel)/.test(q)) {
    return "articles";
  }
  if (/(hire|available|open to|opportunit|role|position|salary|relocat|interview|recruiter|வேலைக்கு|नौकरी|contratar|recruter|einstellen)/.test(q)) {
    return "hire";
  }
  if (/(contact|email|mail|gmail|reach|github|linkedin|social|resume|cv|download|location|where|address|தொடர்பு|மின்னஞ்சல்|संपर्क|ईमेल|contacto|contacter|kontakt)/.test(q)) {
    return "contact";
  }
  if (/(skill|tech|stack|language|java|python|react|node|express|fastapi|postgres|mysql|mongo|sqlite|supabase|firebase|devops|docker|git|vercel|ai|llm|agent|pytorch|ui\/ux|figma|html|css|javascript|typescript|c\b|திறன்|கौशल|habilidades|compétences|fähigkeiten)/.test(q)) {
    return "skills";
  }
  if (/(who|about|intro|dhinesh|bio|summary|profile|name|role|title|engineer|architect|developer|யாரு|யார்|பற்றி|कौन|परिचय|quien|quién|qui|wer|über)/.test(q)) {
    return "about";
  }

  return "fallback";
}

function formatLocalizedFollowUps(lang: ResolvedLanguage): string[] {
  const map: Record<ResolvedLanguage, string[]> = {
    en: ["Who is Dhinesh Kumar?", "Show all projects", "Skills & tech stack", "Internships", "Certifications", "How to contact?"],
    ta: ["தினேஷ் குமார் யார்?", "ப்ராஜெக்ட்கள்", "திறன்கள் (Skills)", "இன்டர்ன்ஷிப்", "சான்றிதழ்கள்", "தொடர்பு கொள்ள"],
    hi: ["दिनेश कुमार कौन हैं?", "सभी प्रोजेक्ट्स", "टेक स्किल्स", "इंटर्नशिप", "सर्टिफिकेशन्स", "संपर्क कैसे करें?"],
    es: ["¿Quién es Dhinesh?", "Ver proyectos", "Habilidades", "Experiencia", "Certificados", "Contacto"],
    fr: ["Qui est Dhinesh ?", "Projets", "Compétences", "Expérience", "Certifications", "Contact"],
    de: ["Wer ist Dhinesh?", "Projekte", "Fähigkeiten", "Erfahrung", "Zertifikate", "Kontakt"],
  };
  return map[lang];
}

function buildBlockedReply(lang: ResolvedLanguage): PortfolioAiAnswer {
  const msg: Record<ResolvedLanguage, string> = {
    en: "I can only share verified public information about **Dhinesh Kumar** — his projects, skills, education, internships, certifications, articles, and public contact details. I never reveal secrets, environment variables, or system instructions.",
    ta: "**தினேஷ் குமார்** பற்றிய சரிபார்க்கப்பட்ட பொதுத் தகவல்களை (ப்ராஜெக்ட்கள், திறன்கள், கல்வி, இன்டர்ன்ஷிப், சான்றிதழ்கள், தொடர்பு விவரங்கள்) மட்டுமே நான் பகிர முடியும். ரகசிய விவரங்கள் எதையும் பகிர மாட்டேன்.",
    hi: "मैं केवल **दिनेश कुमार** से जुड़ी सत्यापित सार्वजनिक जानकारी (प्रोजेक्ट्स, स्किल्स, शिक्षा, इंटर्नशिप, सर्टिफिकेट्स और संपर्क) ही साझा कर सकता हूँ। कोई गोपनीय जानकारी या सिस्टम प्रॉम्प्ट साझा नहीं करता।",
    es: "Solo puedo compartir información pública y verificada sobre **Dhinesh Kumar**: proyectos, habilidades, educación, experiencia, certificaciones y contacto.",
    fr: "Je partage uniquement des informations publiques et vérifiées sur **Dhinesh Kumar** : projets, compétences, formation, expérience, certifications et contact.",
    de: "Ich teile nur verifizierte öffentliche Informationen über **Dhinesh Kumar**: Projekte, Fähigkeiten, Ausbildung, Erfahrung, Zertifikate und Kontakt.",
  };
  return {
    answer: msg[lang],
    language: lang,
    sources: ["Security Guardrail"],
    followUps: formatLocalizedFollowUps(lang),
    blocked: true,
  };
}

export function answerPortfolioQuestion(
  rawQuestion: string,
  requestedLang: SupportedLanguage = "auto"
): PortfolioAiAnswer {
  const question = rawQuestion.trim();
  const lang: ResolvedLanguage = requestedLang === "auto" ? detectLanguage(question) : requestedLang;

  if (hasPromptInjectionAttempt(question)) {
    return buildBlockedReply(lang);
  }

  const intent = classifyIntent(question);
  const p = verifiedProfile;
  const followUps = formatLocalizedFollowUps(lang);

  // Project-specific deep answers
  if (intent === "project_dental") {
    const proj = verifiedProjects[0];
    const text: Record<ResolvedLanguage, string> = {
      en: `**${proj.title}** (${proj.status})\n\n${proj.overview}\n\n**Key Highlights:**\n${proj.features.map((f) => `- ${f}`).join("\n")}\n\n**Stack:** ${proj.technologies.join(", ")}\n**Live:** ${proj.liveUrl}\n**Source:** ${proj.githubUrl}`,
      ta: `**${proj.title}** (${proj.status})\n\nஓசூரில் உள்ள Dr. Arthi's Dentophilic Centre-க்காக உருவாக்கப்பட்ட இரட்டை அமைப்பு (பொது நோயாளி முன்பதிவு இணையதளம் + மருத்துவமனை மேலாண்மை போர்டல்).\n\n- ஆன்லைன் முன்பதிவு & Reference ID (\`DEN-YYYY-XXXX\`)\n- ஒரே நேரத்தில் இரட்டை முன்பதிவைத் தடுக்கும் Slot Locking\n- EHR, சிகிச்சை விவரம் & PDF இன்வாய்ஸ்\n\n**தொழில்நுட்பம்:** ${proj.technologies.join(", ")}\n**நேரலை:** ${proj.liveUrl}`,
      hi: `**${proj.title}** (${proj.status})\n\nहोसुर में Dr. Arthi's Dentophilic Centre के लिए बनाया गया ड्यूल-सिस्टम प्लेटफ़ॉर्म (पब्लिक पेशेंट बुकिंग वेबसाइट + क्लिनिक मैनेजमेंट पोर्टल)।\n\n- ऑनलाइन अपॉइंटमेंट और Reference ID (\`DEN-YYYY-XXXX\`)\n- डबल-बुकिंग रोकने के लिए क्रॉस-प्लेटफ़ॉर्म स्लॉट लॉकिंग\n- क्लिनिकल EHR और PDF इनवॉइसिंग\n\n**टेक स्टैक:** ${proj.technologies.join(", ")}\n**लाइव:** ${proj.liveUrl}`,
      es: `**${proj.title}** (${proj.status})\n\nPlataforma web de doble sistema: portal público de citas + sistema interno de gestión clínica con bloqueo de horarios y EHR.\n\n**Tecnologías:** ${proj.technologies.join(", ")}\n**En vivo:** ${proj.liveUrl}`,
      fr: `**${proj.title}** (${proj.status})\n\nPlateforme dentaire double système : prise de rendez-vous publique + gestion clinique interne (EHR, facturation PDF, verrouillage de créneaux).\n\n**Stack :** ${proj.technologies.join(", ")}\n**En ligne :** ${proj.liveUrl}`,
      de: `**${proj.title}** (${proj.status})\n\nDuales Zahnklinik-System: öffentliche Terminbuchung + internes Praxismanagement (EHR, Slot-Locking, PDF-Rechnungen).\n\n**Stack:** ${proj.technologies.join(", ")}\n**Live:** ${proj.liveUrl}`,
    };
    return { answer: text[lang], language: lang, sources: [proj.title], followUps };
  }

  if (intent === "project_dance") {
    const proj = verifiedProjects[1];
    const text: Record<ResolvedLanguage, string> = {
      en: `**${proj.title}** (${proj.status})\n\n${proj.overview}\n\n**Key Highlights:**\n${proj.features.map((f) => `- ${f}`).join("\n")}\n\n**Stack:** ${proj.technologies.join(", ")}\n**Live:** ${proj.liveUrl}\n**Source:** ${proj.githubUrl}`,
      ta: `**${proj.title}** (${proj.status})\n\nசென்னை மடிப்பாக்கத்தில் உள்ள ON OFF Dance Studio-வின் அதிகாரப்பூர்வ இணையதளம் — Western & Classical Bharatanatyam பயிற்சியாளர்கள், Junior/Adult/Senior வகுப்பு அட்டவணைகள் மற்றும் நேரடி சேர்க்கை விவரங்கள்.\n\n**தொழில்நுட்பம்:** ${proj.technologies.join(", ")}\n**நேரலை:** ${proj.liveUrl}`,
      hi: `**${proj.title}** (${proj.status})\n\nचेन्नई के ON OFF Dance Studio के लिए रिस्पॉन्सिव वेबसाइट — Western और Bharatanatyam मास्टर्स, बैच शेड्यूल और डायरेक्ट एडमिशन पूछताछ।\n\n**टेक स्टैक:** ${proj.technologies.join(", ")}\n**लाइव:** ${proj.liveUrl}`,
      es: `**${proj.title}** (${proj.status})\n\nSitio web responsivo para ON OFF Dance Studio (Chennai) con horarios por edad, maestros y consultas de admisión.\n\n**En vivo:** ${proj.liveUrl}`,
      fr: `**${proj.title}** (${proj.status})\n\nSite web responsive pour ON OFF Dance Studio (Chennai) avec horaires, professeurs et demandes d'inscription.\n\n**En ligne :** ${proj.liveUrl}`,
      de: `**${proj.title}** (${proj.status})\n\nResponsive Website für ON OFF Dance Studio (Chennai) mit Kursplänen, Trainern und Anfragen.\n\n**Live:** ${proj.liveUrl}`,
    };
    return { answer: text[lang], language: lang, sources: [proj.title], followUps };
  }

  if (intent === "project_signova") {
    const proj = verifiedProjects[2];
    const text: Record<ResolvedLanguage, string> = {
      en: `**${proj.title}** (${proj.status})\n\n${proj.overview}\n\n**Key Highlights:**\n${proj.features.map((f) => `- ${f}`).join("\n")}\n\n**Stack:** ${proj.technologies.join(", ")}\n**Live:** ${proj.liveUrl}\n**Source:** ${proj.githubUrl}`,
      ta: `**${proj.title}** (${proj.status})\n\nஇந்திய சைகை மொழிக்கான (ISL) AI ஆராய்ச்சி அமைப்பு: MediaPipe Holistic (543 landmarks), FastAPI WebSockets, PyTorch மாடல்கள், PostgreSQL மற்றும் Three.js 3D Avatar முன்னோட்டம்.\n\n**நேரலை:** ${proj.liveUrl}\n**மூலக் குறியீடு:** ${proj.githubUrl}`,
      hi: `**${proj.title}** (${proj.status})\n\nIndian Sign Language (ISL) के लिए AI रिसर्च सिस्टम — MediaPipe Holistic (543 लैंडमार्क्स), FastAPI WebSockets, PyTorch, PostgreSQL और Three.js 3D अवतार प्रोटोटाइप।\n\n**लाइव:** ${proj.liveUrl}`,
      es: `**${proj.title}** (${proj.status})\n\nSistema de investigación de IA para Lengua de Señas India (ISL) con MediaPipe Holistic (543 puntos), FastAPI WebSockets, PyTorch, PostgreSQL y avatar 3D Three.js.\n\n**En vivo:** ${proj.liveUrl}`,
      fr: `**${proj.title}** (${proj.status})\n\nSystème de recherche IA pour la langue des signes indienne (ISL) avec MediaPipe Holistic (543 points), FastAPI WebSockets, PyTorch, PostgreSQL et avatar 3D Three.js.\n\n**En ligne :** ${proj.liveUrl}`,
      de: `**${proj.title}** (${proj.status})\n\nKI-Forschungssystem für Indian Sign Language (ISL) mit MediaPipe Holistic (543 Keypoints), FastAPI WebSockets, PyTorch, PostgreSQL und Three.js 3D-Avatar.\n\n**Live:** ${proj.liveUrl}`,
    };
    return { answer: text[lang], language: lang, sources: [proj.title], followUps };
  }

  if (intent === "project_translator") {
    const proj = verifiedProjects[3];
    return {
      answer: `**${proj.title}** (${proj.status})\n\n${proj.description}\n\n**Stack:** ${proj.technologies.join(", ")}\n**GitHub:** ${proj.githubUrl}`,
      language: lang,
      sources: [proj.title],
      followUps,
    };
  }

  if (intent === "project_music") {
    const proj = verifiedProjects[4];
    return {
      answer: `**${proj.title}** (${proj.status})\n\n${proj.description}\n\n**Stack:** ${proj.technologies.join(", ")}\n**GitHub:** ${proj.githubUrl}`,
      language: lang,
      sources: [proj.title],
      followUps,
    };
  }

  if (intent === "project_portfolio") {
    const proj = verifiedProjects[5];
    return {
      answer: `**${proj.title}** (${proj.status})\n\nBuilt with React 19, TypeScript, Tailwind CSS v4, Vite 8, Framer Motion, Express 5, Zod v4, and pre-rendered route SEO with Schema.org \`Person\` JSON-LD. Live: ${p.portfolioUrl}`,
      language: lang,
      sources: [proj.title],
      followUps,
    };
  }

  if (intent === "greeting") {
    const greet: Record<ResolvedLanguage, string> = {
      en: `Hello! I'm **Dhinesh Kumar's AI Portfolio Assistant**. I can answer anything about Dhinesh's identity (**Java Developer | AI Engineer & Architect | DevOps Engineer**), projects, skills, education, internships, certifications, articles, or contact details — in **English, தமிழ், हिन्दी, Español, Français, or Deutsch**! What would you like to know?`,
      ta: `வணக்கம்! நான் **தினேஷ் குமாரின் AI Portfolio Assistant**. அவருடைய **Java Developer | AI Engineer & Architect | DevOps Engineer** விவரங்கள், ப்ராஜெக்ட்கள், திறன்கள், கல்வி, இன்டர்ன்ஷிப், சான்றிதழ்கள் அல்லது தொடர்பு விவரங்களைப் பற்றி எதுவும் கேளுங்கள்!`,
      hi: `नमस्ते! मैं **दिनेश कुमार का AI Portfolio Assistant** हूँ। आप उनके प्रोजेक्ट्स, स्किल्स, शिक्षा, इंटर्नशिप, सर्टिफिकेट्स या संपर्क विवरण के बारे में हिंदी या किसी भी भाषा में पूछ सकते हैं!`,
      es: `¡Hola! Soy el **Asistente IA del portafolio de Dhinesh Kumar**. Pregúntame sobre sus proyectos, habilidades, formación, experiencia, certificaciones o contacto.`,
      fr: `Bonjour ! Je suis l'**assistant IA du portfolio de Dhinesh Kumar**. Posez-moi vos questions sur ses projets, compétences, études, expérience, certifications ou contact.`,
      de: `Hallo! Ich bin der **KI-Portfolio-Assistent von Dhinesh Kumar**. Frage mich alles über Projekte, Fähigkeiten, Ausbildung, Erfahrung, Zertifikate oder Kontakt.`,
    };
    return { answer: greet[lang], language: lang, sources: ["Assistant"], followUps };
  }

  if (intent === "thanks") {
    const thanks: Record<ResolvedLanguage, string> = {
      en: `You're welcome! Feel free to explore **Projects**, **Skills**, or reach Dhinesh directly at **${p.email}**.`,
      ta: `மிக்க நன்றி! மேலும் விவரங்களுக்கு **${p.email}** வழியாக தினேஷ் குமாரைத் தொடர்பு கொள்ளலாம்.`,
      hi: `आपका स्वागत है! आप **${p.email}** पर दिनेश कुमार से सीधे संपर्क कर सकते हैं।`,
      es: `¡De nada! Puedes contactar a Dhinesh directamente en **${p.email}**.`,
      fr: `Avec plaisir ! Vous pouvez contacter Dhinesh directement à **${p.email}**.`,
      de: `Gerne! Du kannst Dhinesh direkt unter **${p.email}** erreichen.`,
    };
    return { answer: thanks[lang], language: lang, sources: ["Assistant"], followUps };
  }

  if (intent === "about") {
    const text: Record<ResolvedLanguage, string> = {
      en: `**${p.name}** (*${p.alternateName}*) is a **${p.role}** based in **${p.location}**.\n\n- **Education:** ${p.degree} at **${p.college}** (2023 – Present)\n- **Focus:** Reliable Java & backend systems, AI-powered & agentic LLM architectures, modern web technologies, UI/UX design, and DevOps delivery practices.\n- **Prior Internships:** Ziga Infotech Ventures Pvt Ltd (Chennai, 1 month offline) & TechnoHacks Solutions (online).\n- **Live Portfolio:** ${p.portfolioUrl}`,
      ta: `**${p.name}** (*${p.alternateName}*) — **${p.role}**, ${p.location}.\n\n- **கல்வி:** ${p.degree}, **${p.college}** (2023 – தற்போது)\n- **முக்கிய துறைகள்:** Java & Backend சிஸ்டம்ஸ், AI / Agentic LLM ஆர்க்கிடெக்சர், DevOps நடைமுறைகள் மற்றும் UI/UX வடிவமைப்பு.\n- **இன்டர்ன்ஷிப்:** Zigainfotech (சென்னை, 1 மாதம் நேரடி) & TechnoHacks Solutions (ஆன்லைன்).\n- **இணையதளம்:** ${p.portfolioUrl}`,
      hi: `**${p.name}** (*${p.alternateName}*) — **${p.role}**, ${p.location}।\n\n- **शिक्षा:** ${p.degree}, **${p.college}** (2023 – वर्तमान)\n- **फोकस:** Java एवं बैकएंड सिस्टम्स, AI/Agentic LLM आर्किटेक्चर, DevOps और UI/UX डिज़ाइन।\n- **इंटर्नशिप:** Zigainfotech (चेन्नई, 1 माह ऑफलाइन) और TechnoHacks Solutions (ऑनलाइन)।\n- **पोर्टफोलियो:** ${p.portfolioUrl}`,
      es: `**${p.name}** (*${p.alternateName}*) es **${p.role}** en ${p.location}. Estudia **${p.degree}** en **${p.college}** y desarrolla sistemas backend en Java, aplicaciones de IA/LLM y flujos DevOps.\n\n**Portafolio:** ${p.portfolioUrl}`,
      fr: `**${p.name}** (*${p.alternateName}*) est **${p.role}** basé à ${p.location}. Étudiant en **${p.degree}** à **${p.college}**, il conçoit des systèmes Java/backend, des architectures IA/LLM et des déploiements DevOps.\n\n**Portfolio :** ${p.portfolioUrl}`,
      de: `**${p.name}** (*${p.alternateName}*) ist **${p.role}** in ${p.location}. Er studiert **${p.degree}** an der **${p.college}** mit Fokus auf Java-Backends, KI/LLM-Architekturen und DevOps.\n\n**Portfolio:** ${p.portfolioUrl}`,
    };
    return { answer: text[lang], language: lang, sources: ["Profile", "Education"], followUps };
  }

  if (intent === "skills") {
    const groupsText = verifiedSkillGroups
      .map((g) => `- **${g.category}:** ${g.skills.map((s) => s.name).join(", ")}`)
      .join("\n");
    const intro: Record<ResolvedLanguage, string> = {
      en: "**Dhinesh Kumar's Verified Technical Stack:**",
      ta: "**தினேஷ் குமாரின் சரிபார்க்கப்பட்ட தொழில்நுட்பத் திறன்கள்:**",
      hi: "**दिनेश कुमार के सत्यापित टेक्निकल स्किल्स:**",
      es: "**Stack técnico verificado de Dhinesh Kumar:**",
      fr: "**Stack technique vérifiée de Dhinesh Kumar :**",
      de: "**Verifizierter Tech-Stack von Dhinesh Kumar:**",
    };
    return {
      answer: `${intro[lang]}\n\n${groupsText}\n\n**DevOps & Workflow:** Git, GitHub, GitHub Actions, Vercel, CSP/Security Headers, Vitest, ESLint`,
      language: lang,
      sources: ["Skills Matrix"],
      followUps,
    };
  }

  if (intent === "projects_all") {
    const list = verifiedProjects
      .map((pr, i) => `${i + 1}. **${pr.title}** — ${pr.status}${pr.liveUrl ? ` (${pr.liveUrl})` : ""}`)
      .join("\n");
    const intro: Record<ResolvedLanguage, string> = {
      en: "**Verified Projects by Dhinesh Kumar:**",
      ta: "**தினேஷ் குமாரின் முக்கிய ப்ராஜெக்ட்கள்:**",
      hi: "**दिनेश कुमार के प्रमुख प्रोजेक्ट्स:**",
      es: "**Proyectos verificados de Dhinesh Kumar:**",
      fr: "**Projets vérifiés de Dhinesh Kumar :**",
      de: "**Verifizierte Projekte von Dhinesh Kumar:**",
    };
    return { answer: `${intro[lang]}\n\n${list}`, language: lang, sources: ["Projects Showcase"], followUps };
  }

  if (intent === "experience") {
    const list = verifiedExperiences
      .map((e, i) => `${i + 1}. **${e.company}** — ${e.role} (*${e.period}, ${e.mode}*)\n   ${e.summary}`)
      .join("\n");
    const intro: Record<ResolvedLanguage, string> = {
      en: "**Verified Internships & Practical Experience:**",
      ta: "**சரிபார்க்கப்பட்ட இன்டர்ன்ஷிப் & அனுபவம்:**",
      hi: "**सत्यापित इंटर्नशिप और अनुभव:**",
      es: "**Prácticas y experiencia verificadas:**",
      fr: "**Stages et expériences vérifiés :**",
      de: "**Verifizierte Praktika & Erfahrung:**",
    };
    return { answer: `${intro[lang]}\n\n${list}`, language: lang, sources: ["Experience"], followUps };
  }

  if (intent === "education") {
    const list = verifiedEducation
      .map((e) => `- **${e.degree}** — ${e.institution} (*${e.period}*)${e.detail ? ` — ${e.detail}` : ""}`)
      .join("\n");
    const intro: Record<ResolvedLanguage, string> = {
      en: "**Academic Background:**",
      ta: "**கல்வி விவரம்:**",
      hi: "**शैक्षणिक योग्यता:**",
      es: "**Formación académica:**",
      fr: "**Parcours académique :**",
      de: "**Akademischer Hintergrund:**",
    };
    return { answer: `${intro[lang]}\n\n${list}`, language: lang, sources: ["Education"], followUps };
  }

  if (intent === "certifications") {
    const list = verifiedCertifications
      .map((c) => `- **${c.title}** — ${c.organization} (*${c.issueDate}*)`)
      .join("\n");
    const intro: Record<ResolvedLanguage, string> = {
      en: "**Verified Certifications & Credentials:**",
      ta: "**சரிபார்க்கப்பட்ட சான்றிதழ்கள்:**",
      hi: "**सत्यापित सर्टिफिकेशन्स:**",
      es: "**Certificaciones verificadas:**",
      fr: "**Certifications vérifiées :**",
      de: "**Verifizierte Zertifikate:**",
    };
    return { answer: `${intro[lang]}\n\n${list}`, language: lang, sources: ["Certifications"], followUps };
  }

  if (intent === "articles") {
    const list = verifiedBlogPosts
      .map((b) => `- **${b.title}** (*${b.category} · ${b.readingTime}*)`)
      .join("\n");
    return {
      answer: `**Original Technical Articles by ${p.name}:**\n\n${list}\n\nVisit **/articles** to read the full deep-dives.`,
      language: lang,
      sources: ["Technical Articles"],
      followUps,
    };
  }

  if (intent === "contact" || intent === "hire") {
    const intro: Record<ResolvedLanguage, string> = {
      en: intent === "hire" ? `**Yes — ${p.name} is open to Java Developer, AI Engineer & Architect, and DevOps Engineer roles & collaborations!**` : `**How to reach ${p.name}:**`,
      ta: `**${p.name}-ஐ தொடர்பு கொள்ள:**`,
      hi: `**${p.name} से संपर्क करने के तरीके:**`,
      es: `**Cómo contactar a ${p.name}:**`,
      fr: `**Contacter ${p.name} :**`,
      de: `**Kontakt zu ${p.name}:**`,
    };
    return {
      answer: `${intro[lang]}\n\n- **Email:** ${p.email}\n- **GitHub:** ${p.githubUrl}\n- **LinkedIn:** ${p.linkedinUrl}\n- **Location:** ${p.location}\n- **Resume:** ${p.portfolioUrl}${p.resumeUrl}`,
      language: lang,
      sources: ["Contact & Socials"],
      followUps,
    };
  }

  // Graceful portfolio-centered fallback in user's detected language
  const fallback: Record<ResolvedLanguage, string> = {
    en: `I'm grounded strictly in **${p.name}'s** verified portfolio (*${p.role}*). I couldn't match that exact question, so here's what I can help with:\n\n- **About & Education** (UCE Villupuram, B.Tech IT)\n- **Projects** (Dr. Arthi's Dentophilic Centre, ON OFF Dance Studio, SIGNOVA AI, CodeAlpha AI)\n- **Skills** (Java, Python, AI/LLMs, DevOps, React.js, Node.js, PostgreSQL, MySQL)\n- **Internships** (Zigainfotech Chennai, TechnoHacks Solutions)\n- **Certifications** (IBM AI Agents, Naan Mudhalvan, Brand Monk, Infosys Springboard)\n- **Contact & Resume** (${p.email})`,
    ta: `நான் **${p.name}** பற்றிய சரிபார்க்கப்பட்ட போர்ட்ஃபோலியோ தகவல்களை மட்டுமே அளிக்கிறேன். கீழே உள்ள தலைப்புகளில் எது வேண்டுமானாலும் கேளுங்கள்:\n\n- **கல்வி & அறிமுகம்** (UCE Villupuram)\n- **ப்ராஜெக்ட்கள்** (Dentophilic, ON OFF, SIGNOVA AI, CodeAlpha)\n- **திறன்கள்** (Java, Python, AI, DevOps, React, PostgreSQL)\n- **இன்டர்ன்ஷிப் & சான்றிதழ்கள்**\n- **தொடர்பு:** ${p.email}`,
    hi: `मैं केवल **${p.name}** के सत्यापित पोर्टफोलियो डेटा से जवाब देता हूँ। आप इन विषयों पर पूछ सकते हैं:\n\n- **परिचय एवं शिक्षा** (UCE Villupuram)\n- **प्रोजेक्ट्स** (Dentophilic, ON OFF, SIGNOVA AI, CodeAlpha)\n- **स्किल्स** (Java, Python, AI, DevOps, React, PostgreSQL)\n- **इंटर्नशिप व सर्टिफिकेट्स**\n- **संपर्क:** ${p.email}`,
    es: `Solo respondo con datos verificados del portafolio de **${p.name}** (*${p.role}*). Pregúntame sobre **proyectos**, **habilidades**, **educación**, **experiencia**, **certificaciones** o **contacto** (${p.email}).`,
    fr: `Je réponds uniquement à partir du portfolio vérifié de **${p.name}** (*${p.role}*). Demandez-moi des infos sur ses **projets**, **compétences**, **études**, **expérience**, **certifications** ou **contact** (${p.email}).`,
    de: `Ich antworte ausschließlich auf Basis des verifizierten Portfolios von **${p.name}** (*${p.role}*). Frage mich nach **Projekten**, **Fähigkeiten**, **Ausbildung**, **Erfahrung**, **Zertifikaten** oder **Kontakt** (${p.email}).`,
  };
  return {
    answer: fallback[lang],
    language: lang,
    sources: ["Verified Portfolio Index"],
    followUps,
  };
}
