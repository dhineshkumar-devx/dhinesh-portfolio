import {
  verifiedBlogPosts,
  verifiedCertifications,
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
  if (/[\u0B80-\u0BFF]/.test(text)) return "ta";
  if (/[\u0900-\u097F]/.test(text)) return "hi";

  const q = ` ${text.toLowerCase().replace(/[?!.,;:()]/g, " ")} `;

  if (/\b(vanakkam|yaaru|yaru|enna|eppadi|sollunga|sollu|pathi|pathri|panra|padipu|padippu|velai|thodarbu|nandri|irukku|enga|evvalavu|per|peyar)\b/.test(q)) {
    return "ta";
  }
  if (/\b(namaste|kaun|kya|batao|bataiye|kaise|kahan|dikhao|padhai|shiksha|kaam|sampark|shukriya|dhanyavad|naam|kitne|hai|hain)\b/.test(q)) {
    return "hi";
  }
  if (/\b(hola|quien|quién|sobre|proyectos|proyecto|habilidades|experiencia|educacion|educación|contacto|gracias|certificados|nombre|dónde|donde)\b/.test(q)) {
    return "es";
  }
  if (/\b(bonjour|salut|qui est|projets|projet|compétences|competences|expérience|experience|études|etudes|contacter|merci|certifications|nom|où)\b/.test(q)) {
    return "fr";
  }
  if (/\b(hallo|guten|wer ist|projekte|projekt|fähigkeiten|faehigkeiten|erfahrung|ausbildung|kontakt|danke|zertifikate|über|ueber|heißt|heisst|woher)\b/.test(q)) {
    return "de";
  }

  return "en";
}

function localized<T>(lang: ResolvedLanguage, map: Record<ResolvedLanguage, T>): T {
  return map[lang] ?? map.en;
}

const ALL_SKILL_NAMES = verifiedSkillGroups.flatMap((g) => g.skills.map((s) => s.name));

export function answerPortfolioQuestion(
  rawQuestion: string,
  requestedLang: SupportedLanguage = "auto"
): PortfolioAiAnswer {
  const question = rawQuestion.trim();
  const q = question.toLowerCase().replace(/[?!.,;:'"]+/g, " ").replace(/\s+/g, " ").trim();
  const lang: ResolvedLanguage = requestedLang === "auto" ? detectLanguage(question) : requestedLang;
  const p = verifiedProfile;

  const reply = (
    answer: string,
    sources: string[] = [],
    followUps: string[] = [],
    blocked = false
  ): PortfolioAiAnswer => ({ answer, language: lang, sources, followUps, blocked });

  // 0. Guardrails
  if (hasPromptInjectionAttempt(question)) {
    return reply(
      localized(lang, {
        en: "I can only answer questions about Dhinesh Kumar's public portfolio — I don't share system details or secrets.",
        ta: "தினேஷ் குமாரின் பொது போர்ட்ஃபோலியோ தகவல்களை மட்டுமே நான் பகிர முடியும்.",
        hi: "मैं केवल दिनेश कुमार के पब्लिक पोर्टफोलियो से जुड़ी जानकारी साझा कर सकता हूँ।",
        es: "Solo puedo responder sobre el portafolio público de Dhinesh Kumar.",
        fr: "Je ne peux répondre que sur le portfolio public de Dhinesh Kumar.",
        de: "Ich kann nur Fragen zu Dhinesh Kumars öffentlichem Portfolio beantworten.",
      }),
      [],
      [],
      true
    );
  }

  // 1. Greeting & Thanks (short, human!)
  if (/^(hi|hello|hey|yo|sup|hii|helo|good morning|good afternoon|good evening|vanakkam|namaste|hola|bonjour|salut|hallo|வணக்கம்|नमस्ते)$/.test(q)) {
    return reply(
      localized(lang, {
        en: "Hey! Ask me anything about Dhinesh Kumar — his work, skills, projects, background, or how to reach him.",
        ta: "வணக்கம்! தினேஷ் குமார் பற்றி எது வேண்டுமானாலும் கேளுங்கள் — ப்ராஜெக்ட்கள், திறன்கள், கல்வி அல்லது தொடர்பு விவரம்.",
        hi: "नमस्ते! दिनेश कुमार के बारे में कुछ भी पूछिए — प्रोजेक्ट्स, स्किल्स, पढ़ाई या संपर्क।",
        es: "¡Hola! Pregúntame lo que quieras sobre Dhinesh Kumar: proyectos, habilidades, experiencia o contacto.",
        fr: "Bonjour ! Posez-moi n'importe quelle question sur Dhinesh Kumar : projets, compétences, parcours ou contact.",
        de: "Hallo! Frag mich alles über Dhinesh Kumar — Projekte, Fähigkeiten, Erfahrung oder Kontakt.",
      })
    );
  }

  if (/\b(thank|thanks|thx|tq|nandri|shukriya|dhanyavad|gracias|merci|danke)\b|நன்றி|धन्यवाद/.test(q)) {
    return reply(
      localized(lang, {
        en: "Anytime! Let me know if you want to know anything else about Dhinesh.",
        ta: "பரவாயில்லை! மேலும் ஏதேனும் தெரிந்து கொள்ள வேண்டுமா?",
        hi: "कोई बात नहीं! कुछ और पूछना हो तो बताइए।",
        es: "¡De nada! Avísame si necesitas algo más.",
        fr: "Avec plaisir ! N'hésitez pas si vous avez d'autres questions.",
        de: "Sehr gerne! Sag Bescheid, wenn du noch etwas wissen möchtest.",
      })
    );
  }

  // 2. Ultra-specific single-fact questions (SHORT, DIRECT, HUMAN!)
  // Name only
  if (
    (/\b(name|naam|peyar|per|nombre|nom|heißt|heisst|called)\b/.test(q) || /பெயர்|नाम/.test(question)) &&
    !/\b(college|project|company|school|cert|university)\b/.test(q)
  ) {
    return reply(
      localized(lang, {
        en: `His name is **${p.name}** (also known as **${p.alternateName}**).`,
        ta: `அவருடைய பெயர் **${p.name}** (**${p.alternateName}** என்றும் அழைக்கப்படுகிறார்).`,
        hi: `उनका नाम **${p.name}** है (उन्हें **${p.alternateName}** के नाम से भी जाना जाता है)।`,
        es: `Se llama **${p.name}** (también conocido como **${p.alternateName}**).`,
        fr: `Il s'appelle **${p.name}** (aussi connu sous le nom de **${p.alternateName}**).`,
        de: `Sein Name ist **${p.name}** (auch bekannt als **${p.alternateName}**).`,
      })
    );
  }

  // Email only
  if (/\b(email|e mail|mail|gmail|correo)\b|மின்னஞ்சல்|ईमेल/.test(q)) {
    return reply(
      localized(lang, {
        en: `You can email Dhinesh at **${p.email}**.`,
        ta: `தினேஷ் குமாரின் மின்னஞ்சல்: **${p.email}**.`,
        hi: `आप दिनेश को **${p.email}** पर ईमेल कर सकते हैं।`,
        es: `Puedes escribir a Dhinesh a **${p.email}**.`,
        fr: `Vous pouvez écrire à Dhinesh à **${p.email}**.`,
        de: `Du erreichst Dhinesh per E-Mail unter **${p.email}**.`,
      })
    );
  }

  // Phone / privacy question (honest, natural!)
  if (/\b(phone|number|mobile|whatsapp|call|contact number)\b|போன்|மொபைல்|फ़ोन|फोन|नंबर/.test(q)) {
    return reply(
      localized(lang, {
        en: `Dhinesh doesn't share a personal phone number publicly on this site — the best way to reach him is by email at **${p.email}** or on LinkedIn (${p.linkedinUrl}).`,
        ta: `தனிப்பட்ட தொலைபேசி எண் இங்கு பொதுவாகப் பகிரப்படவில்லை. **${p.email}** வழியாகவோ LinkedIn (${p.linkedinUrl}) வழியாகவோ தொடர்பு கொள்ளலாம்.`,
        hi: `दिनेश अपना निजी फ़ोन नंबर यहाँ सार्वजनिक रूप से साझा नहीं करते — संपर्क के लिए **${p.email}** या LinkedIn (${p.linkedinUrl}) सबसे अच्छा है।`,
        es: `Dhinesh no publica su teléfono personal aquí. Puedes contactarlo por correo en **${p.email}** o en LinkedIn.`,
        fr: `Dhinesh ne partage pas son numéro personnel ici. Vous pouvez le contacter par e-mail à **${p.email}**.`,
        de: `Dhinesh teilt hier keine private Telefonnummer. Am besten erreichst du ihn per E-Mail unter **${p.email}**.`,
      })
    );
  }

  // Location only
  if (/\b(where|location|city|place|live|lives|from|native|stay|town|country|district|dónde|donde|woher|wohnst)\b|எங்க|இடம்|कहाँ|कहा|शहर/.test(q)) {
    return reply(
      localized(lang, {
        en: `Dhinesh is based in **${p.location}**.`,
        ta: `தினேஷ் குமார் **${p.location}**-இல் வசித்து வருகிறார்.`,
        hi: `दिनेश **${p.location}** से हैं।`,
        es: `Dhinesh vive en **${p.location}**.`,
        fr: `Dhinesh est basé à **${p.location}**.`,
        de: `Dhinesh lebt in **${p.location}**.`,
      })
    );
  }

  // GitHub only
  if (/\b(github|git profile|repos|repositories)\b/.test(q) && !/\b(actions|workflow|project|signova|dental|dance|music|translat)\b/.test(q)) {
    return reply(
      localized(lang, {
        en: `His GitHub profile is ${p.githubUrl}.`,
        ta: `அவருடைய GitHub பக்கம்: ${p.githubUrl}`,
        hi: `उनकी GitHub प्रोफ़ाइल: ${p.githubUrl}`,
        es: `Su perfil de GitHub es ${p.githubUrl}.`,
        fr: `Son profil GitHub est ${p.githubUrl}.`,
        de: `Sein GitHub-Profil ist ${p.githubUrl}.`,
      })
    );
  }

  // LinkedIn only
  if (/\blinkedin\b/.test(q)) {
    return reply(
      localized(lang, {
        en: `You can connect with Dhinesh on LinkedIn here: ${p.linkedinUrl}`,
        ta: `LinkedIn-இல் தொடர்பு கொள்ள: ${p.linkedinUrl}`,
        hi: `LinkedIn पर जुड़ें: ${p.linkedinUrl}`,
        es: `Su LinkedIn es ${p.linkedinUrl}.`,
        fr: `Son LinkedIn est ${p.linkedinUrl}.`,
        de: `Sein LinkedIn-Profil ist ${p.linkedinUrl}.`,
      })
    );
  }

  // Resume / CV only
  if (/\b(resume|cv|pdf|download)\b/.test(q)) {
    return reply(
      localized(lang, {
        en: `Sure — you can download his resume here: ${p.portfolioUrl}${p.resumeUrl}`,
        ta: `அவருடைய ரெஸ்யூமை இங்கே பதிவிறக்கலாம்: ${p.portfolioUrl}${p.resumeUrl}`,
        hi: `आप उनका रिज़्यूमे यहाँ से डाउनलोड कर सकते हैं: ${p.portfolioUrl}${p.resumeUrl}`,
        es: `Puedes descargar su currículum aquí: ${p.portfolioUrl}${p.resumeUrl}`,
        fr: `Vous pouvez télécharger son CV ici : ${p.portfolioUrl}${p.resumeUrl}`,
        de: `Seinen Lebenslauf kannst du hier herunterladen: ${p.portfolioUrl}${p.resumeUrl}`,
      })
    );
  }

  // Role / title / profession only
  if (/\b(role|title|job title|profession|designation|what does he do|what do you do|specializ|focus)\b/.test(q) && !/\b(project|intern)\b/.test(q)) {
    return reply(
      localized(lang, {
        en: `Dhinesh works as a **Java Developer**, **AI Engineer & Architect**, and **DevOps Engineer**.`,
        ta: `தினேஷ் குமார் ஒரு **Java Developer**, **AI Engineer & Architect**, மற்றும் **DevOps Engineer**.`,
        hi: `दिनेश एक **Java Developer**, **AI Engineer & Architect**, और **DevOps Engineer** हैं।`,
        es: `Dhinesh es **Java Developer**, **AI Engineer & Architect** y **DevOps Engineer**.`,
        fr: `Dhinesh est **Java Developer**, **AI Engineer & Architect** et **DevOps Engineer**.`,
        de: `Dhinesh ist **Java Developer**, **AI Engineer & Architect** und **DevOps Engineer**.`,
      })
    );
  }

  // Availability / Hiring
  if (/\b(available|open to work|hire|hiring|freelance|job|opportunity|opportunities|recruit)\b|வேலைக்கு|नौकरी/.test(q)) {
    return reply(
      localized(lang, {
        en: `Yes, Dhinesh is open to opportunities and collaborations in Java development, AI engineering & architecture, and DevOps. Feel free to email him at **${p.email}**.`,
        ta: `ஆம், தினேஷ் Java, AI Engineering & Architecture, மற்றும் DevOps வாய்ப்புகளுக்குத் தயாராக உள்ளார். **${p.email}** வழியாகத் தொடர்பு கொள்ளலாம்.`,
        hi: `हाँ, दिनेश Java, AI Engineering & Architecture, और DevOps भूमिकाओं व सहयोग के लिए उपलब्ध हैं। आप **${p.email}** पर संपर्क कर सकते हैं।`,
        es: `Sí, está abierto a oportunidades en Java, IA y DevOps. Escríbele a **${p.email}**.`,
        fr: `Oui, il est ouvert aux opportunités en Java, IA et DevOps. Écrivez-lui à **${p.email}**.`,
        de: `Ja, er ist offen für Stellen und Projekte in Java, KI und DevOps. Schreib ihm an **${p.email}**.`,
      })
    );
  }

  // College only
  if (/\b(college|university|campus|institution|anna)\b|கல்லூரி|कॉलेज/.test(q) && !/\b(school|hsc|sslc|10th|12th)\b/.test(q)) {
    return reply(
      localized(lang, {
        en: `He studies at **${p.college}** (a constituent college of Anna University).`,
        ta: `அவர் **${p.college}** (அண்ணா பல்கலைக்கழகத்தின் உறுப்புக் கல்லூரி) இல் படிக்கிறார்.`,
        hi: `वह **${p.college}** (Anna University) में पढ़ाई कर रहे हैं।`,
        es: `Estudia en **${p.college}** (Anna University).`,
        fr: `Il étudie à **${p.college}** (Anna University).`,
        de: `Er studiert an der **${p.college}** (Anna University).`,
      })
    );
  }

  // Degree / Branch only
  if (/\b(degree|btech|b tech|branch|department|major|course|studying|year)\b/.test(q) && !/\b(cert|ibm|infosys|school)\b/.test(q)) {
    return reply(
      localized(lang, {
        en: `He's pursuing a **${p.degree}** (2023 – Present) at ${p.college}.`,
        ta: `அவர் ${p.college}-இல் **${p.degree}** (2023 – தற்போது) பயின்று வருகிறார்.`,
        hi: `वह ${p.college} से **${p.degree}** (2023 – वर्तमान) कर रहे हैं।`,
        es: `Cursa **${p.degree}** (2023 – actualidad) en ${p.college}.`,
        fr: `Il poursuit un **${p.degree}** (2023 – présent) à ${p.college}.`,
        de: `Er studiert **${p.degree}** (2023 – heute) an der ${p.college}.`,
      })
    );
  }

  // School / Marks / HSC / SSLC only
  if (/\b(school|hsc|sslc|10th|12th|marks|percentage|score|grade)\b|பள்ள|स्कूल|प्रतिशत/.test(q)) {
    return reply(
      localized(lang, {
        en: `He completed both his SSLC (2021) and HSC (2023, **86.5%**) at **VRP Higher Secondary School, Villupuram**.`,
        ta: `அவர் தனது SSLC (2021) மற்றும் HSC (2023, **86.5%**) படிப்பை **விழுப்புரம் VRP Higher Secondary School**-இல் முடித்தார்.`,
        hi: `उन्होंने **VRP Higher Secondary School, Villupuram** से SSLC (2021) और HSC (2023, **86.5%**) पूरी की।`,
        es: `Completó su secundaria (SSLC 2021 y HSC 2023, **86.5%**) en **VRP Higher Secondary School, Villupuram**.`,
        fr: `Il a effectué sa scolarité à **VRP Higher Secondary School, Villupuram** (HSC 2023 : **86,5 %**).`,
        de: `Er hat seinen Schulabschluss an der **VRP Higher Secondary School, Villupuram** gemacht (HSC 2023: **86,5 %**).`,
      })
    );
  }

  // Specific internship queries
  if (/\bziga|zigainfotech\b/.test(q)) {
    const z = verifiedExperiences[0];
    return reply(`Dhinesh did a one-month offline internship at **${z.company}** in Chennai (${z.period}), working with React.js, Node.js, PostgreSQL, Supabase, and REST APIs. He received his completion certificate on 15 Jul 2026.`);
  }
  if (/\btechno ?hacks?\b/.test(q)) {
    const t = verifiedExperiences[1];
    return reply(`He completed an online internship at **${t.company}** (${t.period}), building web interfaces and backend endpoints with React.js, JavaScript, Node.js, and Git/GitHub.`);
  }

  // Specific certificate queries
  if (/\b(ibm|cognitive|langgraph|react agent)\b/.test(q)) {
    const c = verifiedCertifications[0];
    return reply(`He earned **${c.title}** from ${c.organization} on ${c.issueDate} (Credential ID: \`${c.credentialId}\`). You can verify it here: ${c.verifyUrl}`);
  }
  if (/\b(naan mudhalvan|guvi)\b/.test(q)) {
    const c = verifiedCertifications[3];
    return reply(`He holds the **${c.title}** from ${c.organization}, issued on ${c.issueDate} (ID: \`${c.credentialId}\`).`);
  }
  if (/\b(brand monk|nsdc)\b/.test(q)) {
    const c = verifiedCertifications[2];
    return reply(`He received the **${c.title}** from ${c.organization} on ${c.issueDate} (ID: \`${c.credentialId}\`).`);
  }
  if (/\b(infosys|scala|big data)\b/.test(q)) {
    return reply(`Through **Infosys Springboard** (Sep 2026), Dhinesh completed both **Scala Programming** and **Big Data - 301**.`);
  }

  // Count questions (super crisp!)
  if (/\b(how many|count|number of|total)\b/.test(q)) {
    if (/\bproject/.test(q)) {
      return reply(`He showcases **${verifiedProjects.length} projects**: ${verifiedProjects.map((pr) => pr.title).join(", ")}.`);
    }
    if (/\bintern/.test(q)) {
      return reply(`He has completed **2 internships** — one offline at Zigainfotech (Chennai) and one online at TechnoHacks Solutions.`);
    }
    if (/\bcert|credential/.test(q)) {
      return reply(`He lists **${verifiedCertifications.length} verified credentials** on the portfolio, including IBM AI Agents, Ziga Infotech, Naan Mudhalvan, Brand Monk Academy, Infosys Springboard, and TechnoHacks Solutions.`);
    }
    if (/\bskill|tech|language/.test(q)) {
      return reply(`He lists **${ALL_SKILL_NAMES.length} core skills** across frontend, backend, databases, and AI — anchored in Java, Python, AI engineering, and DevOps practices.`);
    }
  }

  // Specific individual projects (natural prose, not robotic dump!)
  if (/\b(dental|arthi|clinic|dentophilic|hosur|patient|ehr)\b|பல்|क्लिनिक/.test(q)) {
    const pr = verifiedProjects[0];
    return reply(
      localized(lang, {
        en: `**${pr.title}** is a dual-system platform Dhinesh built for a dental clinic in Hosur — combining a public patient booking website with an internal clinic portal (EHR, PDF invoices, and cross-platform slot locking to prevent double bookings). Live: ${pr.liveUrl} | Code: ${pr.githubUrl}`,
        ta: `**${pr.title}** என்பது ஓசூர் பல் மருத்துவமனைக்காக தினேஷ் உருவாக்கிய இணையதளம் மற்றும் மேலாண்மை போர்டல் (ஆன்லைன் முன்பதிவு, இரட்டை முன்பதிவைத் தடுக்கும் slot locking, EHR & PDF இன்வாய்ஸ்). நேரலை: ${pr.liveUrl}`,
        hi: `**${pr.title}** होसुर के एक डेंटल क्लिनिक के लिए बनाया गया ड्यूल-सिस्टम प्लेटफ़ॉर्म है — ऑनलाइन बुकिंग वेबसाइट और क्लिनिक मैनेजमेंट पोर्टल (EHR, PDF बिलिंग, स्लॉट लॉकिंग)। लाइव: ${pr.liveUrl}`,
        es: `**${pr.title}** es una plataforma de doble sistema para una clínica dental: portal público de citas y gestión clínica interna con EHR y bloqueo de horarios. En vivo: ${pr.liveUrl}`,
        fr: `**${pr.title}** est une plateforme dentaire double système : prise de rendez-vous publique et gestion clinique interne (EHR, factures PDF). En ligne : ${pr.liveUrl}`,
        de: `**${pr.title}** ist ein duales Zahnklinik-System mit öffentlicher Terminbuchung und internem Praxismanagement (EHR, Slot-Locking). Live: ${pr.liveUrl}`,
      })
    );
  }
  if (/\b(onoff|on off|dance|studio|bharatanatyam|madipakkam|gopinath)\b|நடனம்|डांस/.test(q)) {
    const pr = verifiedProjects[1];
    return reply(
      localized(lang, {
        en: `**${pr.title}** is a responsive website for a dance studio in Madipakkam, Chennai, featuring Western and Classical Bharatanatyam masters, age-grouped batch timetables, gallery, and admissions enquiries. Live: ${pr.liveUrl} | Code: ${pr.githubUrl}`,
        ta: `**${pr.title}** என்பது சென்னை மடிப்பாக்கத்தில் உள்ள நடனப் பள்ளிக்கான இணையதளம் — Western & Bharatanatyam பயிற்சியாளர்கள், வகுப்பு அட்டவணைகள் மற்றும் சேர்க்கை விவரங்கள். நேரலை: ${pr.liveUrl}`,
        hi: `**${pr.title}** चेन्नई के एक डांस स्टूडियो की रिस्पॉन्सिव वेबसाइट है — ट्रेनर्स, बैच शेड्यूल और एडमिशन पूछताछ के साथ। लाइव: ${pr.liveUrl}`,
        es: `**${pr.title}** es el sitio web responsivo para un estudio de danza en Chennai con horarios, profesores y consultas. En vivo: ${pr.liveUrl}`,
        fr: `**${pr.title}** est le site web responsive d'un studio de danse à Chennai avec horaires, professeurs et inscriptions. En ligne : ${pr.liveUrl}`,
        de: `**${pr.title}** ist eine responsive Website für ein Tanzstudio in Chennai mit Kursplänen und Trainern. Live: ${pr.liveUrl}`,
      })
    );
  }
  if (/\b(signova|sign language|isl|mediapipe|avatar|landmark)\b|சைகை|साइन/.test(q)) {
    const pr = verifiedProjects[2];
    return reply(
      localized(lang, {
        en: `**${pr.title}** is Dhinesh's AI research system for Indian Sign Language. It pairs MediaPipe Holistic (543 landmarks) and FastAPI WebSockets with PyTorch sequence models, PostgreSQL, and a Three.js 3D signing avatar prototype. Live: ${pr.liveUrl} | Code: ${pr.githubUrl}`,
        ta: `**${pr.title}** என்பது இந்திய சைகை மொழிக்கான (ISL) AI ஆராய்ச்சி அமைப்பு — MediaPipe Holistic (543 landmarks), FastAPI WebSockets, PyTorch, PostgreSQL மற்றும் Three.js 3D Avatar முன்னோட்டம். நேரலை: ${pr.liveUrl}`,
        hi: `**${pr.title}** Indian Sign Language के लिए एक AI रिसर्च सिस्टम है — MediaPipe Holistic (543 लैंडमार्क्स), FastAPI WebSockets, PyTorch, PostgreSQL और Three.js 3D अवतार प्रोटोटाइप। लाइव: ${pr.liveUrl}`,
        es: `**${pr.title}** es su sistema de IA para Lengua de Señas India con MediaPipe Holistic, FastAPI WebSockets, PyTorch, PostgreSQL y un avatar 3D Three.js. En vivo: ${pr.liveUrl}`,
        fr: `**${pr.title}** est son système IA pour la langue des signes indienne avec MediaPipe Holistic, FastAPI WebSockets, PyTorch, PostgreSQL et un avatar 3D Three.js. En ligne : ${pr.liveUrl}`,
        de: `**${pr.title}** ist ein KI-Forschungssystem für Indian Sign Language mit MediaPipe Holistic, FastAPI WebSockets, PyTorch, PostgreSQL und einem Three.js 3D-Avatar. Live: ${pr.liveUrl}`,
      })
    );
  }
  if (/\b(translat|edge-tts|tts|language tool)\b|மொழிபெயர்|अनुवाद/.test(q)) {
    const pr = verifiedProjects[3];
    return reply(`**${pr.title}** is a multi-engine FastAPI translator supporting 38+ languages with auto-detection, neural text-to-speech (\`edge-tts\`), dark/light mode, and translation history. Code: ${pr.githubUrl}`);
  }
  if (/\b(music|lstm|midi|wav|piano)\b|இசை|संगीत/.test(q)) {
    const pr = verifiedProjects[4];
    return reply(`**${pr.title}** is an interactive PyTorch LSTM music studio built with \`music21\` and FastAPI that trains on Classical and Jazz MIDI data and exports playable WAV/MIDI files with a Piano Roll visualizer. Code: ${pr.githubUrl}`);
  }
  if (/\b(this portfolio|this site|this website|developer platform)\b/.test(q)) {
    return reply(`This site is built with React 19, TypeScript, Tailwind CSS v4, Vite 8, Framer Motion, Zod v4, and pre-rendered route SEO with Schema.org \`Person\` JSON-LD. Code: https://github.com/dhineshkumar-devx/dhinesh-portfolio`);
  }

  // Specific skill check ("does he know X?")
  const specificSkillMatch = q.match(/\b(know|use|uses|experience with|good at|familiar with|expert in)\s+([a-z0-9+#./ -]{1,20})/);
  if (specificSkillMatch) {
    const asked = specificSkillMatch[2].trim();
    const matched = ALL_SKILL_NAMES.find((s) => s.toLowerCase().includes(asked) || asked.includes(s.toLowerCase().replace(".js", "")));
    if (matched) {
      return reply(`Yes! **${matched}** is part of Dhinesh's verified tech stack.`);
    }
    if (/\b(kubernetes|k8s|terraform|jenkins|aws|azure|gcp|spring|spring boot|next ?js|graphql|redis|rust|go|golang|flutter|swift|kotlin)\b/.test(asked)) {
      return reply(`I don't see **${asked}** listed among Dhinesh's verified skills right now — his stack focuses on Java, Python, C, JavaScript/TypeScript, React.js, Node.js, FastAPI, PostgreSQL, MySQL, AI/LLMs, and Git/GitHub Actions/Vercel DevOps workflows.`);
    }
  }

  // 3. Broad conversational answers (human, concise!)
  if (/\b(project|projects|built|made|apps|showcase|work)\b|திட்டம்|ப்ராஜெக்ட்|प्रोजेक्ट|proyecto|projet|projekt/.test(q)) {
    return reply(
      localized(lang, {
        en: `Dhinesh has built 6 featured projects:\n\n- **Dr. Arthi's Dentophilic Centre** — dental clinic website & practice portal (${verifiedProjects[0].liveUrl})\n- **ON OFF Dance Studio** — responsive studio site in Chennai (${verifiedProjects[1].liveUrl})\n- **SIGNOVA AI** — Indian Sign Language AI & 3D avatar prototype (${verifiedProjects[2].liveUrl})\n- **Language Translation Tool** — FastAPI + Neural TTS translator\n- **Music Generation with AI** — PyTorch LSTM MIDI/WAV studio\n- **This Portfolio** — React 19 + SEO identity platform\n\nAsk about any one of them if you want the details!`,
        ta: `தினேஷ் உருவாக்கிய முக்கிய 6 ப்ராஜெக்ட்கள்: **Dr. Arthi's Dentophilic Centre**, **ON OFF Dance Studio**, **SIGNOVA AI**, **Language Translation Tool**, **Music Generation with AI**, மற்றும் இந்த **Portfolio**. இதில் எதைப் பற்றி வேண்டுமானாலும் கேளுங்கள்!`,
        hi: `दिनेश के 6 प्रमुख प्रोजेक्ट्स हैं: **Dr. Arthi's Dentophilic Centre**, **ON OFF Dance Studio**, **SIGNOVA AI**, **Language Translation Tool**, **Music Generation with AI**, और यह **Portfolio**। किसी भी प्रोजेक्ट के बारे में पूछ सकते हैं!`,
        es: `Sus 6 proyectos destacados son **Dr. Arthi's Dentophilic Centre**, **ON OFF Dance Studio**, **SIGNOVA AI**, **Language Translation Tool**, **Music Generation with AI** y este **Portafolio**. ¡Pregúntame por cualquiera!`,
        fr: `Ses 6 projets principaux sont **Dr. Arthi's Dentophilic Centre**, **ON OFF Dance Studio**, **SIGNOVA AI**, **Language Translation Tool**, **Music Generation with AI** et ce **Portfolio**.`,
        de: `Seine 6 Hauptprojekte sind **Dr. Arthi's Dentophilic Centre**, **ON OFF Dance Studio**, **SIGNOVA AI**, **Language Translation Tool**, **Music Generation with AI** und dieses **Portfolio**.`,
      })
    );
  }

  if (/\b(intern|internship|internships|experience|work history)\b|அனுபவம்|இன்டர்ன்|इंटर्नशिप|अनुभव|experienc|erfahrung/.test(q)) {
    return reply(
      localized(lang, {
        en: `Dhinesh has completed two internships: a one-month offline internship at **Zigainfotech (Chennai)** working with React.js, PostgreSQL, Supabase, and REST APIs, and an online internship at **TechnoHacks Solutions**. He also built live client websites for a dental clinic in Hosur and a dance studio in Chennai.`,
        ta: `தினேஷ் இரண்டு இன்டர்ன்ஷிப் செய்துள்ளார்: **Zigainfotech (சென்னை)** நிறுவனத்தில் 1 மாத நேரடி இன்டர்ன்ஷிப் மற்றும் **TechnoHacks Solutions** நிறுவனத்தில் ஆன்லைன் இன்டர்ன்ஷிப். மேலும் இரண்டு கிளையன்ட் இணையதளங்களையும் உருவாக்கியுள்ளார்.`,
        hi: `दिनेश ने दो इंटर्नशिप पूरी की हैं: चेन्नई में **Zigainfotech** (1 माह ऑफलाइन) और **TechnoHacks Solutions** (ऑनलाइन)। इसके अलावा उन्होंने दो लाइव क्लाइंट वेबसाइट्स भी बनाई हैं।`,
        es: `Ha realizado dos prácticas: **Zigainfotech (Chennai)** presencial de 1 mes y **TechnoHacks Solutions** en línea, además de dos sitios web reales para clientes.`,
        fr: `Il a effectué deux stages : **Zigainfotech (Chennai)** en présentiel (1 mois) et **TechnoHacks Solutions** en ligne, plus deux sites clients en production.`,
        de: `Er hat zwei Praktika absolviert: **Zigainfotech (Chennai)** vor Ort (1 Monat) und **TechnoHacks Solutions** online, sowie zwei Live-Kundenwebsites.`,
      })
    );
  }

  if (/\b(cert|certification|certifications|credential|credentials|badge)\b|சான்றிதழ்|प्रमाणपत्र|certific|zertifikat/.test(q)) {
    return reply(
      localized(lang, {
        en: `He holds verified credentials including **Fundamentals of AI Agents** (IBM Skills Network / Cognitive Class), **UI and UX Design** (Naan Mudhalvan & GUVI), **UI/UX Participation** (Brand Monk Academy & NSDC), **Scala Programming & Big Data - 301** (Infosys Springboard), plus his internship certificates from **Ziga Infotech** and **TechnoHacks Solutions**.`,
        ta: `அவரிடம் **IBM Skills Network (Fundamentals of AI Agents)**, **Naan Mudhalvan & GUVI (UI/UX)**, **Brand Monk Academy**, **Infosys Springboard (Scala & Big Data - 301)**, மற்றும் **Ziga Infotech / TechnoHacks** இன்டர்ன்ஷிப் சான்றிதழ்கள் உள்ளன.`,
        hi: `उनके पास **IBM Skills Network (Fundamentals of AI Agents)**, **Naan Mudhalvan & GUVI (UI/UX)**, **Brand Monk Academy**, **Infosys Springboard (Scala & Big Data - 301)** और **Ziga Infotech / TechnoHacks** के इंटर्नशिप सर्टिफिकेट्स हैं।`,
        es: `Cuenta con certificaciones de **IBM Skills Network (AI Agents)**, **Naan Mudhalvan & GUVI (UI/UX)**, **Brand Monk Academy**, **Infosys Springboard** y sus certificados de prácticas.`,
        fr: `Il détient des certifications de **IBM Skills Network (AI Agents)**, **Naan Mudhalvan & GUVI (UI/UX)**, **Brand Monk Academy**, **Infosys Springboard** et ses attestations de stage.`,
        de: `Er besitzt Zertifikate von **IBM Skills Network (AI Agents)**, **Naan Mudhalvan & GUVI (UI/UX)**, **Brand Monk Academy**, **Infosys Springboard** sowie Praktikumszertifikate.`,
      })
    );
  }

  if (/\b(education|study|academic|background|qualification)\b|கல்வி|पढ़ाई|शिक्षा|educac|études|ausbildung/.test(q)) {
    return reply(
      localized(lang, {
        en: `Dhinesh is pursuing his **B.Tech in Information Technology** at **University College of Engineering, Villupuram** (2023 – Present). Earlier, he completed HSC (2023, **86.5%**) and SSLC (2021) at VRP Higher Secondary School, Villupuram.`,
        ta: `தினேஷ் **University College of Engineering, Villupuram**-இல் **B.Tech IT** (2023 – தற்போது) படித்து வருகிறார். முன்னதாக VRP Higher Secondary School-இல் HSC (86.5%) மற்றும் SSLC முடித்தார்.`,
        hi: `दिनेश **University College of Engineering, Villupuram** से **B.Tech IT** (2023 – वर्तमान) कर रहे हैं। इससे पहले उन्होंने VRP Higher Secondary School से HSC (86.5%) और SSLC पूरी की।`,
        es: `Estudia **B.Tech IT** en **University College of Engineering, Villupuram** (2023 – actualidad). Terminó HSC (86.5%) en VRP Higher Secondary School.`,
        fr: `Il étudie en **B.Tech IT** à **University College of Engineering, Villupuram** (2023 – présent), après son HSC (86,5 %) à VRP Higher Secondary School.`,
        de: `Er studiert **B.Tech IT** an der **University College of Engineering, Villupuram** (2023 – heute), zuvor HSC (86,5 %) an der VRP Higher Secondary School.`,
      })
    );
  }

  if (/\b(skill|skills|tech|stack|languages|tools|framework|database|devops|java|python|react|node|postgres|mysql|mongo|ai|llm|agent|ui\/ux|figma|html|css|javascript|typescript)\b|திறன்|கौशल|habilidades|compétences|fähigkeiten/.test(q)) {
    return reply(
      localized(lang, {
        en: `Dhinesh works across **Java**, **Python**, **C**, **JavaScript/TypeScript**, **React.js**, **Node.js**, **Express.js**, and **FastAPI** — backed by **PostgreSQL**, **MySQL**, **MongoDB**, and **Supabase**. On the AI & DevOps side, he focuses on **agentic AI/LLM workflows**, **MediaPipe + PyTorch**, **Git/GitHub Actions**, **Vercel**, and security-first web delivery.`,
        ta: `தினேஷின் முக்கிய திறன்கள்: **Java, Python, C, JavaScript/TypeScript, React.js, Node.js, FastAPI, PostgreSQL, MySQL, MongoDB, Supabase**, மேலும் **AI/LLM ஆர்க்கிடெக்சர், MediaPipe, PyTorch, GitHub Actions மற்றும் Vercel DevOps**.`,
        hi: `दिनेश की मुख्य स्किल्स हैं: **Java, Python, C, JavaScript/TypeScript, React.js, Node.js, FastAPI, PostgreSQL, MySQL, MongoDB, Supabase**, और साथ में **AI/LLM, MediaPipe, PyTorch, GitHub Actions व Vercel DevOps**.`,
        es: `Su stack incluye **Java, Python, C, JavaScript/TypeScript, React.js, Node.js, FastAPI, PostgreSQL, MySQL, MongoDB**, además de **IA/LLM, MediaPipe, PyTorch y DevOps con GitHub Actions y Vercel**.`,
        fr: `Sa stack couvre **Java, Python, C, JavaScript/TypeScript, React.js, Node.js, FastAPI, PostgreSQL, MySQL, MongoDB**, ainsi que **IA/LLM, MediaPipe, PyTorch et DevOps (GitHub Actions, Vercel)**.`,
        de: `Sein Stack umfasst **Java, Python, C, JavaScript/TypeScript, React.js, Node.js, FastAPI, PostgreSQL, MySQL, MongoDB**, sowie **KI/LLM, MediaPipe, PyTorch und DevOps (GitHub Actions, Vercel)**.`,
      })
    );
  }

  if (/\b(article|articles|blog|post|posts|writing)\b|கட்டுரை|लेख|artículo|artikel/.test(q)) {
    return reply(`He has written **${verifiedBlogPosts.length} technical articles** covering dual-system dental clinic booking architecture, SIGNOVA AI's 3D ISL pipeline, and security-first developer platform design. You can read them all on **/articles**.`);
  }

  if (/\b(contact|reach|connect|social|links)\b|தொடர்பு|संपर्क|contacto|contacter|kontakt/.test(q)) {
    return reply(
      localized(lang, {
        en: `You can reach Dhinesh at **${p.email}**, check his code on **${p.githubUrl}**, or connect on **${p.linkedinUrl}**.`,
        ta: `தினேஷைத் தொடர்பு கொள்ள: **${p.email}**, GitHub: ${p.githubUrl}, LinkedIn: ${p.linkedinUrl}`,
        hi: `संपर्क करें: **${p.email}**, GitHub: ${p.githubUrl}, LinkedIn: ${p.linkedinUrl}`,
        es: `Puedes contactarlo en **${p.email}**, GitHub: ${p.githubUrl} o LinkedIn: ${p.linkedinUrl}.`,
        fr: `Contactez-le à **${p.email}**, GitHub : ${p.githubUrl} ou LinkedIn : ${p.linkedinUrl}.`,
        de: `Du erreichst ihn unter **${p.email}**, GitHub: ${p.githubUrl} oder LinkedIn: ${p.linkedinUrl}.`,
      })
    );
  }

  if (/\b(who|about|intro|introduce|dhinesh|bio|summary|profile|tell me|yourself)\b|யாரு|யார்|பற்றி|कौन|परिचय|quien|quién|qui|wer|über/.test(q)) {
    return reply(
      localized(lang, {
        en: `**${p.name}** (${p.alternateName}) is a **Java Developer, AI Engineer & Architect, and DevOps Engineer** from Villupuram, Tamil Nadu. He's currently completing his B.Tech in Information Technology at University College of Engineering, Villupuram, and builds practical backend systems, AI/LLM applications, and live client web platforms.`,
        ta: `**${p.name}** (*${p.alternateName}*) விழுப்புரத்தைச் சேர்ந்த ஒரு **Java Developer, AI Engineer & Architect, மற்றும் DevOps Engineer**. இவர் UCE Villupuram கல்லூரியில் B.Tech IT பயின்று வருகிறார்.`,
        hi: `**${p.name}** (*${p.alternateName}*) विल्लुपुरम, तमिलनाडु से एक **Java Developer, AI Engineer & Architect, और DevOps Engineer** हैं। वह UCE Villupuram से B.Tech IT कर रहे हैं।`,
        es: `**${p.name}** (*${p.alternateName}*) es un **Java Developer, AI Engineer & Architect y DevOps Engineer** de Tamil Nadu, India, estudiante de B.Tech IT en UCE Villupuram.`,
        fr: `**${p.name}** (*${p.alternateName}*) est un **Java Developer, AI Engineer & Architect et DevOps Engineer** basé à Villupuram, étudiant en B.Tech IT à UCE Villupuram.`,
        de: `**${p.name}** (*${p.alternateName}*) ist ein **Java Developer, AI Engineer & Architect und DevOps Engineer** aus Tamil Nadu, Indien, und studiert B.Tech IT an der UCE Villupuram.`,
      })
    );
  }

  // Natural human fallback (short, friendly, not robotic!)
  return reply(
    localized(lang, {
      en: `I'm here to answer questions about **Dhinesh Kumar's** portfolio — try asking about his name, skills, projects (like SIGNOVA AI or Dentophilic), education, internships, certifications, or how to contact him.`,
      ta: `**தினேஷ் குமார்** பற்றிய எதை வேண்டுமானாலும் கேளுங்கள் — பெயர், திறன்கள், ப்ராஜெக்ட்கள், கல்வி, இன்டர்ன்ஷிப், சான்றிதழ்கள் அல்லது தொடர்பு விவரம்.`,
      hi: `आप **दिनेश कुमार** के बारे में कुछ भी पूछ सकते हैं — नाम, स्किल्स, प्रोजेक्ट्स, पढ़ाई, इंटर्नशिप, सर्टिफिकेट्स या संपर्क।`,
      es: `Puedo responder sobre **Dhinesh Kumar**: nombre, habilidades, proyectos, educación, experiencia, certificaciones o contacto.`,
      fr: `Je peux répondre sur **Dhinesh Kumar** : nom, compétences, projets, études, expérience, certifications ou contact.`,
      de: `Ich beantworte gerne Fragen zu **Dhinesh Kumar**: Name, Fähigkeiten, Projekte, Studium, Erfahrung, Zertifikate oder Kontakt.`,
    })
  );
}
