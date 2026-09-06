export const profile = {
  name: "Saksham Tanwar",
  location: "New Delhi, India",
  email: "sakshamtanwarr@gmail.com",
  phone: "+91 9990814544",
  role: "Full-Stack Developer",
  roleSecondary: "Applied GenAI Engineer",
  tagline:
    "Building at the intersection of full-stack development and applied GenAI — designing agentic workflows, RAG pipelines, and production-style APIs.",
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
  { value: "26+", label: "Tools & technologies across the stack" },
  { value: "04", label: "Certifications completed" },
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
      "AI Agents & Agentic Workflows",
      "Prompt Engineering",
      "OpenAI APIs (incl. Vision)",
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
      "REST APIs",
      "JWT Authentication",
      "Responsive Design",
    ],
  },
  {
    title: "Languages & Tools",
    kicker: "03",
    skills: ["Python", "JavaScript", "Git / GitHub", "Docker", "Redis"],
  },
  {
    title: "Cloud & Data",
    kicker: "04",
    skills: ["AWS", "Power BI", "Data Visualization"],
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
    slug: "project-pdf",
    title: "Project PDF",
    tagline: "Async Document Intelligence Pipeline",
    year: "2025",
    category: "AI / Backend",
    stack: ["FastAPI", "MongoDB", "Redis", "Docker", "OpenAI Vision API", "LangGraph"],
    bullets: [
      "Architected an async document pipeline decoupling upload from processing via a Redis-backed job queue (RQ), with a 6-stage status tracker (queued → converting → processed) exposed through 3 REST endpoints for real-time job polling.",
      "Built a multi-page extraction worker converting each PDF page to an image and analyzing it through OpenAI's Vision API, with results persisted to MongoDB.",
      "Extended the pipeline with LangGraph to support structured resume-to-JD fit analysis, and containerized the full stack (FastAPI, MongoDB, Redis, worker) via Docker Compose for single-command reproducible setup.",
    ],
    links: { code: "https://github.com/saksham-tanwar" },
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
    links: { code: "https://github.com/saksham-tanwar" },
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
    links: { code: "https://github.com/saksham-tanwar" },
  },
  {
    slug: "skill-swap",
    title: "Skill Swap",
    tagline: "Peer-to-Peer Skill Exchange Platform",
    year: "2024",
    category: "Full-Stack",
    stack: ["MERN Stack", "REST APIs", "JWT", "MongoDB Atlas"],
    bullets: [
      "Built a peer-to-peer microlearning platform on the MERN stack matching users who want to teach a skill with users who want to learn it.",
      "Designed REST APIs and MongoDB Atlas schemas for user profiles, skill listings, and exchange requests, with JWT securing every authenticated route.",
      "Built a full request/response workflow for proposing swaps, tracking exchange status, and managing ongoing learning sessions end-to-end.",
    ],
    links: { code: "https://github.com/saksham-tanwar" },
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
    detail: "Result awaited",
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
];
