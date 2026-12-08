export const profile = {
  name: "Saksham Tanwar",
  location: "New Delhi, India",
  email: "sakshamtanwarr@gmail.com",
  phone: "+91 9990814544",
  role: "Full-Stack Developer",
  roleSecondary: "Applied GenAI Engineer",
  tagline:
    "Building applied GenAI systems end to end — RAG pipelines measured with retrieval evals, tool-using browser agents, and production-style APIs.",
  summary:
    "MCA graduate building at the intersection of full-stack development and applied GenAI — designing agentic workflows, RAG pipelines, and production-style APIs across self-directed projects, backed by MERN stack fundamentals and Amazon Web Services.",
  resumeUrl: "/Saksham_Tanwar_Resume.pdf",
  socials: {
    github: "https://github.com/saksham-tanwar",
    linkedin: "#",
  },
};

export const stats = [
  { value: "04", label: "Self-directed projects shipped" },
  { value: "30+", label: "Tools & technologies across the stack" },
  { value: "05", label: "Certifications completed" },
];

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export type SkillGroup = {
  title: string;
  kicker: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "AI / GenAI",
    kicker: "01",
    skills: [
      "LangChain",
      "LangGraph",
      "Retrieval-Augmented Generation (RAG)",
      "Contextual Retrieval & Retrieval Evaluation",
      "AI Agents & Function Calling",
      "Browser Automation (Playwright)",
      "Prompt Engineering",
      "OpenAI & Gemini APIs",
      "Vector Databases (Qdrant, Pinecone, PGVector)",
      "Neo4j Graph DB",
      "Hugging Face Transformers",
      "MCP Servers",
    ],
  },
  {
    title: "Full-Stack Development",
    kicker: "02",
    skills: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "FastAPI",
      "TypeScript",
      "REST APIs",
      "Server-Sent Events",
      "JWT & OAuth",
      "Responsive Design",
    ],
  },
  {
    title: "Languages & Tools",
    kicker: "03",
    skills: ["Python", "JavaScript", "TypeScript", "Git / GitHub", "Docker", "Redis (RQ)", "pytest"],
  },
  {
    title: "Cloud & Data",
    kicker: "04",
    skills: ["AWS", "Render", "Vercel", "Hugging Face Spaces", "Power BI", "Data Visualization"],
  },
];

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  stack: string[];
  bullets: string[];
  year: string;
  category: string;
  links: { code?: string; live?: string };
};

export const projects: Project[] = [
  {
    slug: "paperchat",
    title: "Paperchat",
    tagline: "RAG Document Q&A with Contextual Retrieval",
    year: "2026",
    category: "AI / RAG",
    stack: ["FastAPI", "React + TypeScript", "MongoDB", "Redis (RQ)", "Docker", "Gemini API", "Embeddings"],
    bullets: [
      "Built a PDF Q&A app with page-cited answers, semantic search and auto-summaries; uploads are processed by an async Redis/RQ worker, with Google sign-in, per-user rate limits and a Dockerized deployment.",
      "Implemented contextual retrieval: an LLM writes a situating context for every chunk (12 chunks per call) before embedding, cutting wrong top-ranked passages from 14 to 2 of 66 evaluation questions; on questions whose chunk never names its subject, top-1 accuracy rose from 29% to 100%, with no regression elsewhere.",
      "Built a retrieval evaluation harness (hit@k, MRR, nDCG on 66 labelled questions, 13 configurations); its results removed rank fusion (MRR 0.84 vs 0.96) and a cross-encoder reranker from the default path after both underperformed plain embeddings.",
    ],
    links: { code: "https://github.com/saksham-tanwar/ProjectPDF" },
  },
  {
    slug: "waypoint",
    title: "Waypoint",
    tagline: "Goal-Driven Browser Agent",
    year: "2026",
    category: "AI / Agents",
    stack: ["Python", "Playwright", "FastAPI", "Gemini function calling", "Server-Sent Events", "Docker"],
    bullets: [
      "Built an observe–decide–act agent that drives a real Chromium browser to a plain-English goal: each step it sees numbered interactive elements plus page text and calls one of 8 tools (navigate, click, type, select, scroll, back, look, finish), streaming each step live over SSE.",
      "Hardened it for public hosting with an SSRF guard that resolves and blocks private and cloud-metadata addresses on every browser request, refusal to type into password fields, prompt-injection-aware instructions, and per-visitor and daily quotas.",
      "Benchmarked on a 9-task suite (search, pagination, multi-hop, icon-only data, safety refusal) at 9/9; traces exposed looping and information visible only as icons, fixed with working-memory notes, revisit detection and an on-demand screenshot tool, cutting total steps 60% (47 → 19) and tokens 40%.",
    ],
    links: { code: "https://github.com/saksham-tanwar/browser-agent" },
  },
  {
    slug: "finova",
    title: "Finova",
    tagline: "AI-Powered Smart Banking & Financial Management System",
    year: "2025",
    category: "Full-Stack / Fintech",
    stack: ["React.js", "Node.js", "Express.js", "Python", "FastAPI", "MongoDB", "JWT", "Tailwind CSS"],
    bullets: [
      "Designed a full-stack fintech simulation spanning banking, investment, and insurance modules across React.js, Node.js/Express, and MongoDB, with JWT-secured flows for every user and transaction path.",
      "Architected 49 REST endpoints across 10 MongoDB schemas, with Helmet, Joi validation, and tiered rate limiting (100 req/15min general, 5 req/15min on auth) hardening the API layer.",
      "Built a decoupled FastAPI AI microservice exposing 4 endpoints — chatbot, document OCR extraction, email intent classification, and investment recommendations — enabling independent scaling of AI workloads.",
      "Built an investment recommendation engine scoring personalized options against user risk profiles and live market data, surfaced directly within the platform.",
    ],
    links: { code: "https://github.com/saksham-tanwar/FINOVA", live: "https://finova-sooty-eight.vercel.app" },
  },
  {
    slug: "nextstep",
    title: "NextStep",
    tagline: "Career Aptitude & College Recommendation Platform",
    year: "2024",
    category: "Full-Stack / EdTech",
    stack: ["React", "Firebase", "Firestore", "Tailwind"],
    bullets: [
      "Built a 30-question career-orientation quiz in React that scores responses against 5 career streams (Science, Arts & Humanities, Commerce, Computers, Vocational) and surfaces the best-fit category instantly.",
      "Designed a Firestore backend with 4 collections (users, assessments, quizzes, results) for real-time profile and result persistence via react-firebase-hooks.",
      "Built a college-matching feature cross-referencing quiz results against a dataset of 26 colleges, including degree programs, cutoffs, and eligibility criteria.",
    ],
    links: { code: "https://github.com/saksham-tanwar/NextStep" },
  },
];

export type EducationItem = {
  period: string;
  title: string;
  place: string;
  detail: string;
};

export const education: EducationItem[] = [
  {
    period: "2024 — 2026",
    title: "Master of Computer Applications (MCA)",
    place: "Institute of Information Technology & Management (IITM), New Delhi",
    detail: "CGPA: 8.5 / 10",
  },
  {
    period: "Mar 2021 — Jun 2024",
    title: "Bachelor of Computer Applications (BCA)",
    place: "Institute of Information Technology & Management (IITM), New Delhi",
    detail: "CGPA: 7.8 / 10",
  },
];

export const certifications: string[] = [
  "GenAI with Python — LangChain, LangGraph, RAG & MCP servers",
  "Full Stack Web Development (MERN Stack) — Online Bootcamp",
  "Artificial Intelligence and Machine Learning using Python — ShapeMySkills",
  "Power BI Fundamentals",
  "Claude Code in Action — Anthropic Academy",
];
