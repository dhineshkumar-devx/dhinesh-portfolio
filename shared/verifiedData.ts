export interface ProfileData {
  name: string;
  alternateName: string;
  shortName: string;
  role: string;
  headline: string;
  subheadline: string;
  summary: string;
  email: string;
  location: string;
  degree: string;
  college: string;
  githubUrl: string;
  linkedinUrl: string;
  portfolioUrl: string;
  resumeUrl: string;
  availableForWork: boolean;
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  detail?: string;
}

export interface SkillEntry {
  name: string;
  level: string;
  proficiency: number; // Visual representation (0-100) for UI skill meters only
}

export interface SkillGroup {
  category: string;
  accent: "cyan" | "violet" | "emerald";
  description: string;
  skills: SkillEntry[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  overview: string;
  problemStatement: string;
  solution: string;
  objectives: string[];
  architecture: string;
  challenges: string[];
  contribution: string;
  technologies: string[];
  features: string[];
  image: string;
  gallery: string[];
  liveUrl: string;
  githubUrl: string;
  status: string;
  category: "Full Stack" | "AI & ML" | "Frontend & UI";
  featured: boolean;
  sortOrder: number;
}

export interface ExperienceItem {
  id: string;
  year: string;
  period: string;
  role: string;
  company: string;
  location: string;
  mode: string;
  duration: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  image?: string;
  logo?: string;
  sortOrder: number;
}

export interface CertificationItem {
  id: string;
  title: string;
  organization: string;
  issueDate: string;
  year: string;
  credentialId: string;
  verifyUrl: string;
  image: string;
  category: "AI & Agents" | "Full Stack" | "UI/UX Design" | "Data & Languages";
  skills: string[];
  sortOrder: number;
}

export interface BlogPostItem {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  readingTime: string;
  publishedAt: string;
  content: string;
}

export const verifiedProfile: ProfileData = {
  name: "Dhinesh Kumar",
  alternateName: "Dhinesh Kumar G",
  shortName: "Dhinesh",
  role: "Java Developer | AI Engineer & Architect | DevOps Engineer",
  headline: "Building Reliable Java Systems, AI Architectures & Cloud-Ready Deployments.",
  subheadline:
    "Dhinesh Kumar is a Java Developer, AI Engineer & Architect, and DevOps Engineer building reliable backend systems, AI-powered applications, and scalable cloud-ready web platforms.",
  summary:
    "Dhinesh Kumar (Dhinesh Kumar G) is a Java Developer, AI Engineer & Architect, and DevOps Engineer pursuing B.Tech in Information Technology at University College of Engineering, Villupuram. He focuses on Java and Python backend engineering, agentic AI and LLM system architecture, modern deployment practices, relational databases (PostgreSQL & MySQL), and UI/UX design.",
  email: "dineshgopu2311@gmail.com",
  location: "Villupuram, Tamil Nadu, India",
  degree: "B.Tech — Information Technology",
  college: "University College of Engineering, Villupuram",
  githubUrl: "https://github.com/dhineshkumar-devx",
  linkedinUrl: "https://www.linkedin.com/in/dhinesh-kumar-240479304/",
  portfolioUrl: "https://dhinesh-kumar.vercel.app",
  resumeUrl: "/resume.pdf",
  availableForWork: true,
};

export const verifiedEducation: EducationItem[] = [
  {
    period: "08/2023 - Present",
    degree: "B.Tech — Information Technology",
    institution:
      "University College of Engineering, Villupuram (A Constituent College of Anna University), Tamil Nadu, India",
    detail:
      "Undergraduate studies focused on Java programming, Databases, AI-powered applications, and modern software architecture.",
  },
  {
    period: "05/2023",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "VRP Higher Secondary School, Villupuram, Tamil Nadu, India",
    detail: "86.5%",
  },
  {
    period: "05/2021",
    degree: "SSLC",
    institution: "VRP Higher Secondary School, Villupuram, Tamil Nadu, India",
  },
];

export const verifiedSkillGroups: SkillGroup[] = [
  {
    category: "Frontend & UI/UX Design",
    accent: "cyan",
    description: "Responsive interfaces, accessible component systems, and clean visual hierarchy.",
    skills: [
      { name: "React.js", level: "Primary", proficiency: 90 },
      { name: "JavaScript", level: "Core", proficiency: 88 },
      { name: "TypeScript", level: "Applied", proficiency: 80 },
      { name: "HTML", level: "Core", proficiency: 92 },
      { name: "CSS", level: "Core", proficiency: 88 },
      { name: "Tailwind CSS", level: "Core", proficiency: 86 },
      { name: "UI/UX Design", level: "Certified", proficiency: 82 },
    ],
  },
  {
    category: "Backend, APIs & Languages",
    accent: "violet",
    description: "Server-side architecture, REST APIs, typed validation, and core programming.",
    skills: [
      { name: "Node.js", level: "Primary", proficiency: 85 },
      { name: "Express.js", level: "Core", proficiency: 82 },
      { name: "Python", level: "AI & APIs", proficiency: 82 },
      { name: "Java", level: "Core", proficiency: 78 },
      { name: "C", level: "Foundations", proficiency: 74 },
      { name: "FastAPI / WebSockets", level: "Applied", proficiency: 75 },
    ],
  },
  {
    category: "Databases & AI Applications",
    accent: "emerald",
    description: "Relational schemas, cloud persistence, computer vision, and agentic AI workflows.",
    skills: [
      { name: "PostgreSQL", level: "Primary", proficiency: 84 },
      { name: "MySQL", level: "Core", proficiency: 80 },
      { name: "Supabase", level: "Applied", proficiency: 76 },
      { name: "MongoDB", level: "Applied", proficiency: 74 },
      { name: "Agentic AI & LLM Apps", level: "IBM Certified", proficiency: 78 },
      { name: "Computer Vision (MediaPipe)", level: "Applied", proficiency: 76 },
    ],
  },
];

export const verifiedProjects: ProjectItem[] = [
  {
    slug: "dr-arthis-dentophilic-centre",
    title: "Dr. Arthi's Dentophilic Centre",
    tagline: "Dental Clinic Website & Practice Management Ecosystem",
    description:
      "A dual-system full-stack healthcare platform built for Dr. Arthi's Dentophilic Centre in Hosur: a responsive patient booking website paired with a clinical practice management portal featuring EHR, billing, and cross-platform slot locking.",
    overview:
      "Designed and developed for Dr. Arthi's Dentophilic Centre (Dr. Arthi Mukeshkannan, B.D.S, TNDC Regd: 31263) in Hosur, Tamil Nadu. The platform pairs a patient-facing dental clinic website for treatment discovery and appointment booking with an internal management portal for patient records, walk-in intake, prescriptions, and invoicing.",
    problemStatement:
      "Clinics accepting both online appointment requests and offline walk-in bookings face double-booked time slots, fragmented patient records, and slow manual billing.",
    solution:
      "Built a dual-app architecture backed by a shared relational booking state with instant reference IDs (DEN-YYYY-XXXX), real-time slot locking across web and reception portals, sequential patient IDs (P-001+), role-based access control, and 2-step OTP password recovery.",
    objectives: [
      "Enable frictionless mobile-first appointment reservations for patients",
      "Eliminate double bookings between online bookings and clinic walk-ins",
      "Support role-based access for Doctor/Admin and Receptionist/Attender workflows",
      "Deliver clear treatment galleries, sterilization standards, and WhatsApp outreach",
    ],
    architecture:
      "Two decoupled React + Vite client applications (Public Patient Website & Management Portal) communicating with Express APIs and a shared transactional database layer with automatic schema migrations, sequential ID generators, and mail-based OTP recovery.",
    challenges: [
      "Synchronizing time-slot availability between online patient bookings and reception walk-ins without race conditions",
      "Structuring separate permission boundaries for Doctor/Admin vs. Attender/Receptionist views",
      "Maintaining healthcare readability and trust across desktop and compact mobile screens",
    ],
    contribution:
      "Owned end-to-end UI/UX design, frontend implementation in React and Tailwind CSS, Express API architecture, appointment slot synchronization, PDF generation, and Vercel deployment.",
    technologies: [
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "React Router",
      "jsPDF",
      "Recharts",
    ],
    features: [
      "Public Patient Booking & Reference ID Generation",
      "Cross-Platform Slot Lock (Website + Clinic Portal)",
      "Clinical EHR, Treatment Charting & PDF Invoices",
      "Role-Based Access Control & 2-Step OTP Recovery",
      "WhatsApp Integration & Healthcare SEO",
    ],
    image: "/projects/dental-clinic.png",
    gallery: [
      "/projects/dental-clinic.png",
      "/projects/dental-hero.png",
      "/projects/dental-doctor.png",
      "/projects/dental-booking.png",
    ],
    liveUrl: "https://dr-arthis-dentophilic-centre.vercel.app/",
    githubUrl: "https://github.com/dhineshkumar-devx/dr-arthis-dentophilic-centre",
    status: "Live — Client Production",
    category: "Full Stack",
    featured: true,
    sortOrder: 1,
  },
  {
    slug: "onoff-dance-studio",
    title: "ON OFF Dance Studio",
    tagline: "Responsive Business Website for Dance Classes, Masters & Admissions",
    description:
      "Official responsive website for ON OFF Dance Studio in Madipakkam, Chennai, showcasing Western and Classical Bharatanatyam masters, age-grouped batch schedules, studio gallery, and direct admissions enquiries.",
    overview:
      "Built for ON OFF Dance Studio (ODS) in Madipakkam, Chennai, directed by R. Gopinath (Western & Urban) and Guru Priya (Classical Bharatanatyam). Presents batch structures for Junior, Adult, and Senior learners alongside pricing plans and studio contact pathways.",
    problemStatement:
      "Local dance studios often rely solely on social media posts, making it difficult for parents and students to compare batch timings, trainer backgrounds, and membership plans.",
    solution:
      "Created a high-contrast dark obsidian and copper-accented responsive studio website with structured schedules, dedicated master spotlights, class categories, and direct enquiry/WhatsApp contact pathways.",
    objectives: [
      "Highlight both founding masters and distinct classical/western disciplines clearly",
      "Organize Junior, Adult, and Senior batch timetables for quick mobile scanning",
      "Provide clear batch admission and enquiry calls to action",
    ],
    architecture:
      "Modular React + Vite frontend with centralized studio configuration (studioConfig), Tailwind CSS utility design system, Framer Motion choreography, and responsive multi-viewport layout.",
    challenges: [
      "Balancing bold cinematic stage photography with readable schedules and contact actions",
      "Keeping animations smooth across mobile devices while preserving high-resolution studio galleries",
    ],
    contribution:
      "Designed and built the responsive business website, centralized studio data configuration, batch timetable presentation, and Vercel deployment.",
    technologies: [
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "Framer Motion",
    ],
    features: [
      "Founding Masters Spotlight (Western & Classical)",
      "Junior / Adult / Senior Batch Schedules",
      "Studio Gallery & Membership Plans",
      "Direct Enquiry & Hotline Integration",
    ],
    image: "/projects/dance-studio.png",
    gallery: ["/projects/dance-studio.png"],
    liveUrl: "https://onoff-iota.vercel.app/",
    githubUrl: "https://github.com/dhineshkumar-devx/ONOFF",
    status: "Live — Client Production",
    category: "Frontend & UI",
    featured: true,
    sortOrder: 2,
  },
  {
    slug: "signova-ai",
    title: "SIGNOVA AI — Indian Sign Language Research System",
    tagline: "MediaPipe Holistic Keypoints, PyTorch Sequence Pipelines & Speech-to-3D Avatar Prototype",
    description:
      "Accessibility-focused full-stack AI research system built with React, TypeScript, FastAPI WebSockets, MediaPipe Holistic (543 landmarks), PyTorch sequence modeling scaffolding, PostgreSQL, and a Three.js 3D signing avatar prototype.",
    overview:
      "SIGNOVA AI explores bidirectional communication between Indian Sign Language (ISL) users and non-signers. It combines a MediaPipe Holistic landmark extraction pipeline and FastAPI WebSocket streaming with an experimental Speech-to-3D-Avatar ISL gloss engine backed by 24 static gesture classes and 26 manual alphabet fingerspelling keyframes.",
    problemStatement:
      "Accessible sign language tooling requires both low-latency spatial landmark extraction from webcam feeds and structured grammar-aware gloss representations rather than isolated keyword outputs.",
    solution:
      "Built an end-to-end architecture pairing a React + TypeScript webcam client and Three.js humanoid avatar engine with an async Python FastAPI backend, PyTorch ST-GCN / Transformer / Bi-LSTM model pipelines, and a PostgreSQL dataset and checkpoint registry.",
    objectives: [
      "Extract normalized 3D hand, pose, and facial landmarks (543 keypoints) from webcam feeds",
      "Stream predictions between the React + TypeScript frontend and FastAPI WebSockets",
      "Prototype a bidirectional Speech-to-ISL-gloss pipeline rendered via an articulated 3D avatar",
    ],
    architecture:
      "React + Vite + TypeScript client (webcam capture, MediaPipe canvas, Three.js avatar) connected via REST and WebSockets to an async Python FastAPI backend, PyTorch ML preprocessing/model modules, and PostgreSQL (SQLAlchemy + Alembic) metadata store.",
    challenges: [
      "Handling frame-to-frame temporal variance and signer normalization across 543 keypoints",
      "Designing a clean WebSocket streaming loop without blocking UI rendering",
      "Clearly scoping dataset limits (24 static gesture classes + A–Z fingerspelling) while building extensible pipelines",
    ],
    contribution:
      "Architected the full-stack React/TypeScript frontend, FastAPI WebSocket integration, MediaPipe landmark pipeline, PostgreSQL ORM schema, and Three.js avatar research prototype.",
    technologies: [
      "React.js",
      "TypeScript",
      "Python",
      "FastAPI",
      "MediaPipe Holistic",
      "PyTorch",
      "PostgreSQL",
      "Three.js",
    ],
    features: [
      "543-Landmark MediaPipe Holistic Extraction",
      "Real-Time WebSocket Streaming Architecture",
      "Speech-to-3D-Avatar ISL Gloss & Fingerspelling Prototype",
      "PostgreSQL Dataset & Checkpoint Registry",
    ],
    image: "/og-image.png",
    gallery: [],
    liveUrl: "https://signova-ai-ashy.vercel.app",
    githubUrl: "https://github.com/dhineshkumar-devx/signova-ai",
    status: "Active Research Prototype",
    category: "AI & ML",
    featured: true,
    sortOrder: 3,
  },
  {
    slug: "codealpha-language-translation-tool",
    title: "Language Translation Tool",
    tagline: "Multi-Engine FastAPI Translator with Neural Text-to-Speech",
    description:
      "A full-stack language translation application built with FastAPI, aiohttp, and Microsoft Edge Neural TTS (edge-tts), supporting 38+ languages with auto-detection, language swap, dark/light themes, and clipboard/history tools.",
    overview:
      "Developed as Task 1 for the CodeAlpha Artificial Intelligence Internship. Provides a responsive dual-pane translation workspace supporting multiple translation providers (Google Translate, Microsoft Translator, and MyMemory fallback) alongside neural voice playback.",
    problemStatement:
      "Many simple translator demos rely on a single fragile endpoint and omit accessible audio playback or clean bilingual workspace UX.",
    solution:
      "Built an async FastAPI backend with modular multi-engine translation providers, neural MP3 speech synthesis via edge-tts (with Web Speech API fallback), unit tests, and a clean dark/light web client with Ctrl+Enter shortcuts and local translation history.",
    objectives: [
      "Support 38+ languages with automatic source language detection and one-click swapping",
      "Provide neural text-to-speech playback for both input and translated text",
      "Maintain reliable API fallbacks without requiring paid keys to run locally",
    ],
    architecture:
      "Python FastAPI REST backend (`/api/translate`, `/api/tts`, `/api/languages`, `/api/health`) using aiohttp and edge-tts, paired with a responsive HTML/CSS/JavaScript dual-pane UI and Python unittest suite.",
    challenges: [
      "Normalizing responses cleanly across multiple translation providers and fallback paths",
      "Gracefully falling back to browser SpeechSynthesis when neural TTS voices are unavailable",
    ],
    contribution:
      "Built the FastAPI backend, multi-provider translator service, neural TTS integration, responsive dual-pane frontend, documentation, and unit tests.",
    technologies: ["Python", "FastAPI", "JavaScript", "HTML", "CSS", "edge-tts"],
    features: [
      "38+ Languages & Auto-Detect with Instant Swap",
      "Multi-Engine Translation (Google, Microsoft, MyMemory)",
      "Neural Text-to-Speech Playback (edge-tts)",
      "Dark/Light Theme, History & Keyboard Shortcuts",
    ],
    image: "/og-image.png",
    gallery: [],
    liveUrl: "",
    githubUrl: "https://github.com/dhineshkumar-devx/CodeAlpha_LanguageTranslationTool",
    status: "Open Source — GitHub",
    category: "AI & ML",
    featured: false,
    sortOrder: 4,
  },
  {
    slug: "codealpha-music-generation-ai",
    title: "Music Generation with AI",
    tagline: "PyTorch LSTM Symbolic Music Studio with MIDI & WAV Synthesis",
    description:
      "An interactive AI music generation studio built with music21, a two-layer PyTorch LSTM neural network, and FastAPI that trains on Classical and Jazz MIDI sequences and exports playable WAV audio and MIDI tracks with a Piano Roll visualizer.",
    overview:
      "Developed as Task 3 for the CodeAlpha Artificial Intelligence Internship. Collects Classical (Bach chorales via music21 corpus) and Jazz MIDI sequences, encodes pitches/chords/durations into sliding windows, trains a PyTorch LSTM, and synthesizes original tracks in the browser.",
    problemStatement:
      "Deep learning music tutorials often stay trapped in notebooks without giving users an interactive way to inspect training progress, sample melodies, or listen to generated MIDI compositions.",
    solution:
      "Created a full-stack web studio combining a FastAPI training/generation backend, music21 preprocessing, temperature and top-k sampling, harmonic WAV synthesis, live loss charts, and a synchronized Piano Roll Canvas.",
    objectives: [
      "Parse real Classical and Jazz MIDI files into pitch-and-duration training sequences",
      "Train a two-layer PyTorch MusicLSTM with checkpointing and gradient clipping",
      "Export generated compositions as both .mid MIDI files and playable .wav audio",
    ],
    architecture:
      "Modular Python pipeline (`dataset.py`, `preprocess.py`, `model.py`, `train.py`, `generate.py`, `audio_synth.py`) served via FastAPI to a responsive HTML/CSS/JavaScript studio with canvas loss chart and piano roll visualizer.",
    challenges: [
      "Representing polyphonic chords, rests, and quantized durations cleanly as symbolic tokens",
      "Balancing musical variety and coherence with temperature and top-k sampling",
    ],
    contribution:
      "Implemented the MIDI preprocessing pipeline, PyTorch LSTM model, audio synthesizer, FastAPI server, Piano Roll UI, and pipeline unit tests.",
    technologies: ["Python", "PyTorch", "music21", "FastAPI", "JavaScript", "HTML", "CSS"],
    features: [
      "Classical & Jazz MIDI Corpus Processing (music21)",
      "2-Layer PyTorch MusicLSTM with Live Loss Chart",
      "Temperature & Top-k Sequence Sampling",
      "WAV Audio & MIDI Export with Piano Roll Visualizer",
    ],
    image: "/og-image.png",
    gallery: [],
    liveUrl: "",
    githubUrl: "https://github.com/dhineshkumar-devx/CodeAlpha_MusicGenerationWithAI",
    status: "Open Source — GitHub",
    category: "AI & ML",
    featured: false,
    sortOrder: 5,
  },
  {
    slug: "dhinesh-developer-platform",
      title: "Dhinesh Kumar Developer Platform",
    tagline: "Multi-Page Personal Identity Platform & Multilingual AI Assistant",
    description:
      "Multi-page personal engineering and Google Search identity platform built with React 19, TypeScript, React Router, Framer Motion, Tailwind CSS, and Vite — featuring route-level SEO, Schema.org Person structured data, a multilingual AI Portfolio Assistant, developer terminal, and Ctrl+K command palette.",
    overview:
      "Upgraded from a single-page portfolio into a modular multi-page developer platform with route-level code splitting, pre-rendered route metadata, structured JSON-LD identity graphs, backend validation, security headers, and dynamic content management.",
    problemStatement:
      "Single-page portfolios limit route-specific search indexing, tightly couple updates to redeploys, and provide little evidence of full-stack engineering or technical SEO discipline.",
    solution:
      "Architected a TypeScript React Router frontend with per-route pre-rendered metadata and Schema.org JSON-LD, backed by an Express + Zod + Prisma + PostgreSQL API, HTTP-only cookie sessions, rate-limited Contact and AI Assistant endpoints, and strict CSP/Helmet security headers.",
    objectives: [
      "Establish a consistent, crawlable Google Search identity across every public route",
      "Provide an interactive AI Lab grounded strictly in verified portfolio records",
      "Protect all administrative endpoints with server-side session authentication",
    ],
    architecture:
      "React 19 + TypeScript + Vite client with lazy-loaded routes and build-time SEO HTML/sitemap generation, communicating over `/api/*` with an Express 5 REST backend, Prisma ORM, PostgreSQL database, and Zod validation schemas.",
    challenges: [
      "Combining SPA interactivity with crawlable per-route metadata, canonical URLs, and valid JSON-LD",
      "Enforcing security hygiene (no client-side secrets, HTTP-only cookies, CSP, rate limiting)",
    ],
    contribution:
      "Full-stack architecture, UI/UX design system, technical SEO and Schema.org implementation, Express + Prisma backend, security hardening, and Vercel deployment setup.",
    technologies: [
      "React.js",
      "TypeScript",
      "React Router",
      "Node.js",
      "Express.js",
      "Prisma",
      "PostgreSQL",
      "Tailwind CSS",
      "Framer Motion",
    ],
    features: [
      "Multi-Page Routing with Pre-Rendered Route Metadata",
      "Schema.org Person, WebSite, Breadcrumb & Article JSON-LD",
      "Multilingual AI Portfolio Assistant, Terminal & Ctrl+K Palette",
      "Security-Hardened Headers, Zod v4 Validation & Reduced Motion",
    ],
    image: "/og-image.png",
    gallery: [],
    liveUrl: "https://dhinesh-kumar.vercel.app",
    githubUrl: "https://github.com/dhineshkumar-devx/dhinesh-portfolio",
    status: "Live — Active Platform",
    category: "Full Stack",
    featured: false,
    sortOrder: 6,
  },
];

export const verifiedExperiences: ExperienceItem[] = [
  {
    id: "ziga-infotech",
    year: "2026",
    period: "06/2026 - 07/2026",
    role: "Full Stack Web Development Intern",
    company: "Zigainfotech (Ziga Infotech Ventures Pvt Ltd)",
    location: "Chennai, Tamil Nadu",
    mode: "Offline / In-Person Internship · 1 Month",
    duration: "1 Month",
    summary:
      "Completed a one-month offline Full Stack Web Development internship in Chennai, building and integrating React frontend components, REST APIs, and relational PostgreSQL / Supabase database workflows.",
    highlights: [
      "Developed and integrated frontend components with backend APIs and relational PostgreSQL / Supabase schemas",
      "Collaborated in-person on feature delivery, debugging, and database-driven web workflows",
      "Completed official internship assessment and received completion certification on 15 Jul 2026",
    ],
    technologies: ["React.js", "Node.js", "PostgreSQL", "Supabase", "REST APIs"],
    image: "/assets/experience/ziga-internship-session.jpg",
    logo: "/assets/experience/ziga-logo.png",
    sortOrder: 1,
  },
  {
    id: "techno-hacks",
    year: "2025 - 2026",
    period: "12/2025 - 01/2026",
    role: "Full Stack Development Intern",
    company: "TechnoHacks Solutions",
    location: "Remote",
    mode: "Online Internship",
    duration: "Online Internship",
    summary:
      "Completed an online internship at TechnoHacks Solutions focused on full-stack web engineering fundamentals across React.js, JavaScript, Node.js, and Git/GitHub delivery workflows.",
    highlights: [
      "Built responsive web interfaces and backend endpoints using structured Git branching workflows",
      "Practiced component architecture, API integration, and debugging across full-stack tasks",
    ],
    technologies: ["React.js", "JavaScript", "Node.js", "Git", "GitHub"],
    sortOrder: 2,
  },
  {
    id: "client-freelance",
    year: "2025 - 2026",
    period: "01/2026 - 12/2026",
    role: "Independent Software Engineer (Client Web Projects)",
    company: "Client Web Projects (Hosur & Chennai)",
    location: "Tamil Nadu, India",
    mode: "Production Client Work",
    duration: "Project-Based",
    summary:
      "Designed, built, and deployed responsive websites and clinic management tooling for Dr. Arthi's Dentophilic Centre (Hosur) and ON OFF Dance Studio (Chennai).",
    highlights: [
      "Delivered live Vercel production deployments with SEO metadata and responsive UI/UX",
      "Built dual-system clinic booking + management tooling to prevent appointment double-bookings",
    ],
    technologies: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "Vercel"],
    sortOrder: 3,
  },
];

export const verifiedCertifications: CertificationItem[] = [
  {
    id: "ibm-ai-agents",
    title: "Fundamentals of AI Agents",
    organization: "Cognitive Class · Powered by IBM Skills Network",
    issueDate: "December 09, 2026",
    year: "2026",
    credentialId: "a01cd023-d08c-4603-be92-646e68222209",
    verifyUrl:
      "https://cognitiveclass.ai/certificates/a01cd023-d08c-4603-be92-646e68222209",
    image: "/assets/certifications/ibm-ai-agents.jpg",
    category: "AI & Agents",
    skills: ["LLM Tools", "LangGraph", "ReAct Agents", "Reflection & Deep Research Agents"],
    sortOrder: 1,
  },
  {
    id: "ziga-internship-cert",
    title: "Full Stack Web Development — Offline Internship Completion",
    organization: "Ziga Infotech Ventures Pvt Ltd, Chennai",
    issueDate: "15 Jul 2026 (06/2026 - 07/2026)",
    year: "2026",
    credentialId: "",
    verifyUrl: "",
    image: "/assets/certifications/ziga-internship.jpg",
    category: "Full Stack",
    skills: ["Full Stack Web Development", "PostgreSQL", "Supabase", "React.js"],
    sortOrder: 2,
  },
  {
    id: "brand-monk-uiux",
    title: "UI/UX — Certificate of Participation",
    organization: "Brand Monk Academy (in association with NSDC)",
    issueDate: "1 Jul 2026",
    year: "2026",
    credentialId: "SMAPARMQ07622389",
    verifyUrl: "",
    image: "/assets/certifications/brand-monk-uiux.jpg",
    category: "UI/UX Design",
    skills: ["UI/UX Principles", "User Flows", "Responsive Wireframing"],
    sortOrder: 3,
  },
  {
    id: "naan-mudhalvan-uiux",
    title: "UI and UX Design Certification",
    organization: "Naan Mudhalvan — Tamil Nadu Skill Development Corporation & GUVI",
    issueDate: "17 Nov 2025",
    year: "2025",
    credentialId: "NMO2526EAU35826293150",
    verifyUrl: "",
    image: "/assets/certifications/naan-mudhalvan-uiux.jpg",
    category: "UI/UX Design",
    skills: ["UI/UX Design", "Design Systems", "Prototyping", "Figma"],
    sortOrder: 4,
  },
  {
    id: "infosys-scala",
    title: "Scala Programming",
    organization: "Infosys Springboard",
    issueDate: "09/2026",
    year: "2026",
    credentialId: "Verified on Resume",
    verifyUrl: "",
    image: "",
    category: "Data & Languages",
    skills: ["Scala", "Functional Programming"],
    sortOrder: 5,
  },
  {
    id: "infosys-big-data",
    title: "Big Data - 301",
    organization: "Infosys Springboard",
    issueDate: "09/2026",
    year: "2026",
    credentialId: "Verified on Resume",
    verifyUrl: "",
    image: "",
    category: "Data & Languages",
    skills: ["Big Data Foundations", "Data Processing"],
    sortOrder: 6,
  },
  {
    id: "techno-hacks-cert",
    title: "Full Stack Development Internship Certificate",
    organization: "TechnoHacks Solutions",
    issueDate: "12/2025 - 01/2026",
    year: "2026",
    credentialId: "Verified on Resume",
    verifyUrl: "",
    image: "",
    category: "Full Stack",
    skills: ["React.js", "Node.js", "Git/GitHub Workflows"],
    sortOrder: 7,
  },
];

export const verifiedBlogPosts: BlogPostItem[] = [
  {
    slug: "preventing-double-bookings-dual-system-clinic-architecture",
    title: "Preventing Double Bookings in a Dual-System Dental Clinic Ecosystem",
    excerpt:
      "Architectural lessons from building both a public patient booking website and an internal clinic management portal for Dr. Arthi's Dentophilic Centre.",
    category: "System Architecture",
    tags: ["React", "Express", "Transactions", "Healthcare UX"],
    readingTime: "5 min read",
    publishedAt: "2026-11-18",
    content: `When a local healthcare clinic accepts appointments online while also registering walk-in patients at the reception desk, two separate systems quickly drift out of sync.

### The Core Problem
In **Dr. Arthi's Dentophilic Centre**, patients reserve consultation slots through a public mobile-friendly web portal, while clinic staff manage daily queues and walk-in patients in a separate management dashboard. Without a single source of truth for slot availability, two people can claim the same slot simultaneously.

### Architectural Approach
- **Shared Transactional State**: Both the public website API and the clinic management portal query and lock slots against the same database record.
- **Deterministic Reference IDs**: Online reservations return an instant tracking reference (\`DEN-YYYY-XXXX\`), while clinical intake assigns sequential patient identifiers (\`P-001+\`).
- **Role-Separated Views**: Receptionists/Attenders handle check-ins and walk-ins, while Doctors/Admins access clinical charting, invoices, and 2-step OTP password recovery.

### Key Takeaway
Designing around operational reality—rather than treating a clinic website as a static brochure—turns a simple React project into dependable daily infrastructure.`,
  },
  {
    slug: "signova-ai-mediapipe-holistic-to-3d-avatar-architecture",
    title: "Designing SIGNOVA AI: From 543 Landmarks to a 3D ISL Signing Prototype",
    excerpt:
      "How combining MediaPipe Holistic keypoint extraction, FastAPI WebSockets, PyTorch sequence pipelines, and a Three.js avatar creates a grounded Indian Sign Language research platform.",
    category: "AI Engineering",
    tags: ["Computer Vision", "MediaPipe", "FastAPI", "Three.js"],
    readingTime: "6 min read",
    publishedAt: "2026-12-01",
    content: `Building accessible AI tooling for Indian Sign Language (ISL) requires separating spatial landmark extraction, sequence modeling, and honest evaluation of dataset limits.

### Pipeline Breakdown
- **Landmark Extraction**: MediaPipe Holistic extracts 543 3D keypoints (33 pose, 21 left hand, 21 right hand, and 468 face mesh points) directly from camera frames.
- **Streaming Transport**: A React + TypeScript client streams normalized landmark sequences to an async Python **FastAPI** backend over WebSockets.
- **Sequence Modeling & Persistence**: PyTorch model modules (ST-GCN, Spatial Transformer, Bi-LSTM) structure temporal experiments while PostgreSQL (via SQLAlchemy & Alembic) tracks dataset metadata and checkpoints.
- **Speech-to-3D-Avatar Prototype**: A Three.js articulated humanoid avatar animates verified sign library poses (24 static gesture classes) and A–Z manual alphabet fingerspelling keyframes from ISL gloss sequences.

### Honest Scoping Matters
Documenting what the current dataset supports—static gesture classes plus fingerspelling rather than claiming fluent continuous sentence-level translation—keeps engineering research credible and maintainable.`,
  },
  {
    slug: "security-first-full-stack-portfolio-architecture",
    title: "Designing a Security-First Developer Platform Architecture",
    excerpt:
      "Moving beyond static brochure sites: HTTP-only session cookies, Zod v4 request validation, Helmet CSP headers, technical SEO, and grounded AI assistants.",
    category: "Security & Backend",
    tags: ["Security", "PostgreSQL", "Prisma", "Zod", "SEO"],
    readingTime: "5 min read",
    publishedAt: "2026-12-10",
    content: `A developer portfolio should demonstrate the same engineering standards you apply to client systems—especially when introducing an AI assistant, contact ingestion, technical SEO, and an admin CMS.

### Security Controls Implemented
- **Server-Side Validation with Zod**: Every incoming JSON payload—contact enquiries, AI chat prompts, login credentials, and admin updates—is strictly schema-validated before touching database queries.
- **HTTP-Only Cookie Sessions**: Admin authentication hashes passwords with \`bcryptjs\` and stores opaque session tokens in \`httpOnly\`, \`SameSite=Lax\` cookies backed by a PostgreSQL \`Session\` table—never \`localStorage\`.
- **Rate Limiting & Abuse Protection**: Dedicated rate limiters guard login attempts, contact submissions (paired with honeypot fields), and AI assistant requests.
- **Grounded AI Guardrails**: Prompts are sanitized, bounded in length, and restricted to verified portfolio context so visitors cannot trigger arbitrary execution or leak internal admin state.`,
  },
];
