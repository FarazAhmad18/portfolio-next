// Single source of truth for the portfolio's real content (from Faraz's CV).

export const PROFILE = {
  name: "Faraz Ahmad",
  role: "Full-Stack AI Engineer",
  location: "Lahore, PK",
  coords: "31.52°N",
  email: "farazahmad9887@gmail.com",
  phone: "+92 340 6723387",
  github: "https://github.com/FarazAhmad18",
  linkedin: "https://linkedin.com/in/farazahmad",
  available: "Available 2026",
  tagline:
    "I turn raw signal into shipped systems — voice agents, RAG pipelines and multi-agent orchestration on React, Next.js, Node & Supabase.",
  statement:
    "A systems thinker who asks the right architectural questions. I've built a 12-agent legal workspace, RAG over case PDFs at zero embedding cost, and reviewed production LLM output daily — hallucinations don't get past me.",
  ethos:
    "I don't ship demos — I ship systems that survive production: observable, typed, and judged only by whether they actually work.",
};

export const STATS = [
  { value: "12", label: "Agents · Co-Counsel" },
  { value: "8", label: "Global markets" },
  { value: "$0", label: "Embedding cost" },
  { value: "3+", label: "Production AI apps" },
];

export type Project = {
  no: string;
  name: string;
  accent: string; // the italic-accented part of the name
  what: string;
  desc: string;
  tags: string[];
  url: string;
  href: string;
};

export const PROJECTS: Project[] = [
  {
    no: "01",
    name: "Co-",
    accent: "Counsel",
    what: "AI Legal Workspace · Solo Attorneys",
    desc: "A 12-agent compound architecture — drafter, witness prep, risk analyzer, deadline extractor and more — sharing state through a synthesized “Case Brain.” End-to-end RAG over case PDFs with local embeddings (zero API cost) and pincite resolution that deep-links every fact to its exact source page.",
    tags: ["Next.js 16", "pgvector + HNSW", "Transformers.js", "Groq · Llama 70B", "Tavily", "SSE"],
    url: "co-counsel-sable.vercel.app",
    href: "https://co-counsel-sable.vercel.app",
  },
  {
    no: "02",
    name: "Fund",
    accent: "wise",
    what: "AI Finance Advisor · Portfolio Tracker",
    desc: "A personalized AI advisor conditioned on each user's portfolio and goals, with live web search for time-sensitive questions. Weighted-average-cost P&L, day-by-day historical value reconstruction, and composite financial-health scoring — live across 8 global markets.",
    tags: ["Next.js 16", "Supabase · RLS", "Groq · Llama 3.3", "Tavily", "Yahoo Finance", "PSX API"],
    url: "fund-wise.vercel.app",
    href: "https://fund-wise.vercel.app",
  },
  {
    no: "03",
    name: "Estate",
    accent: "AI",
    what: "Full-Stack Real-Estate Platform · AI",
    desc: "Real-time buyer–agent messaging over JWT-authenticated sockets, a function-calling chatbot that queries the live property database, an LLM description generator, and a 10-table relational schema with role-based access for buyers, agents and admins.",
    tags: ["React 19", "Express 5", "PostgreSQL", "Socket.io", "Gemini 2.5 Flash", "JWT · RBAC"],
    url: "estateai-ujv2.vercel.app",
    href: "https://estateai-ujv2.vercel.app",
  },
];

export type Role = {
  when: string;
  active?: boolean;
  title: string;
  org: string;
  points: string[];
};

export const EXPERIENCE: Role[] = [
  {
    when: "Jan 2026 — Present",
    active: true,
    title: "AI Operations Engineer",
    org: "Polycomputing — AI Agency · Car-dealership clients",
    points: [
      "Built React modules for the internal agent-operations dashboard monitoring live agent activity across dealership clients.",
      "Tuned prompt templates in a multi-step agent system — tone & behavior across email and SMS workflows.",
      "Reviewed AI-generated outreach before it reached customers: flagged hallucinations, tone drift and factual errors across multiple CRM accounts.",
    ],
  },
  {
    when: "Oct — Dec 2025",
    title: "Freelance E-Commerce Developer",
    org: "Cheap Ass Bikes — Netherlands (remote)",
    points: [
      "Built and managed multiple Shopify stores from product setup to go-live; EU payments (iDEAL, card), shipping rules, conversion-optimized pages.",
      "Extended reach to bol.com — the largest Dutch marketplace — owning listings, catalog and order workflows.",
      "Owned the full client lifecycle: requirements → build-out → delivery → post-launch revisions.",
    ],
  },
];

export const ABOUT_META = [
  { k: "Education", v: "BS Software Engineering — University of Central Punjab, Lahore (2021–2025)" },
  { k: "Industries", v: "Legal-tech · Fintech · Real-estate · E-commerce · Automotive AI" },
  { k: "Languages", v: "English — Professional · Urdu — Native" },
];

export type SkillCat = "fe" | "be" | "db" | "ai" | "to";
export const SKILL_LEGEND: { key: SkillCat; label: string }[] = [
  { key: "fe", label: "Frontend" },
  { key: "be", label: "Backend" },
  { key: "db", label: "Database" },
  { key: "ai", label: "AI / LLM" },
  { key: "to", label: "Tools" },
];

export const SKILLS: { name: string; cat: SkillCat }[] = [
  { name: "React 19", cat: "fe" }, { name: "Next.js 16", cat: "fe" }, { name: "Redux Toolkit", cat: "fe" },
  { name: "Tailwind v4", cat: "fe" }, { name: "Vite", cat: "fe" }, { name: "Recharts", cat: "fe" },
  { name: "Node.js", cat: "be" }, { name: "Express 5", cat: "be" }, { name: "REST · MVC", cat: "be" },
  { name: "Socket.io", cat: "be" }, { name: "JWT · RBAC", cat: "be" }, { name: "SSE", cat: "be" }, { name: "Stripe", cat: "be" },
  { name: "PostgreSQL", cat: "db" }, { name: "pgvector + HNSW", cat: "db" }, { name: "MongoDB", cat: "db" },
  { name: "MySQL", cat: "db" }, { name: "Row-Level Security", cat: "db" },
  { name: "RAG", cat: "ai" }, { name: "Vector search", cat: "ai" }, { name: "Multi-agent", cat: "ai" },
  { name: "Function calling", cat: "ai" }, { name: "Groq · Llama", cat: "ai" },
  { name: "Gemini · OpenAI · Anthropic", cat: "ai" }, { name: "VAPI", cat: "ai" },
  { name: "Git & GitHub", cat: "to" }, { name: "Vercel", cat: "to" }, { name: "Postman", cat: "to" },
  { name: "Shopify", cat: "to" }, { name: "Claude Code", cat: "to" },
];

export const SKILL_COLORS: Record<SkillCat, string> = {
  fe: "#4fe3c1", be: "#7aa2ff", db: "#b78bff", ai: "#ffcf6a", to: "#9aa3ad",
};

export const NAV = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#arsenal", label: "Arsenal" },
  { href: "#contact", label: "Contact" },
];
