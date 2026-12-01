/**
 * Single source of truth for every professional claim on the site.
 *
 * All copy here must match the current CV word for word
 * (public/Wilber_Ulloa_Jorge_CV_EN.pdf). Do not add, embellish or reword
 * claims in components — render them from this file. The planned
 * "Ask about Wilber" chat will use this same file as its knowledge base.
 */

export type Project = {
  /** Sub-heading inside a role, e.g. "Xmenu — sole developer". */
  name: string;
  stack: string[];
  bullets: string[];
};

export type Role = {
  id: string;
  title: string;
  company: string;
  location: string;
  dates: string;
  /** Italic context line under the role heading. */
  context?: string;
  stack?: string[];
  bullets?: string[];
  /** Roles split into several products (e.g. XtremeAI). */
  projects?: Project[];
};

export type Education = {
  id: string;
  title: string;
  centerName: string;
  location: string;
  dates: string;
};

export type SkillGroup = {
  id: string;
  label: string;
  icon: string;
  skills: string[];
};

export type Metric = {
  id: string;
  value: string;
  label: string;
};

export type Language = {
  id: string;
  name: string;
  level: string;
};

export const SITE_URL = "https://wilberulloa.dev";

export const NAME = "Wilber Ulloa Jorge";
export const JOB_TITLE = "Senior Fullstack Engineer";

export const HEADLINE =
  "Senior Fullstack Engineer · Python (FastAPI, Django) · AI Agents (LLM) · React / TypeScript";
/** Same headline broken into the hero's three display lines. */
export const HERO_LINES = [
  "Senior Fullstack Engineer",
  "Python (FastAPI, Django)",
  "AI Agents (LLM) · React / TypeScript",
];

export const LOCATION = "Seville, Spain";
export const WORK_MODE =
  "Open to fully remote (Europe, USA) or hybrid in Seville";
export const AVAILABILITY = "Available immediately";
export const LOCATION_LINE = [LOCATION, WORK_MODE, AVAILABILITY].join(" · ");

export const META = {
  title:
    "Wilber Ulloa Jorge, Senior Fullstack Engineer (Python · AI Agents · React)",
  description:
    "Senior Fullstack Engineer with 8+ years shipping production products end to end: Python (FastAPI, Django), LLM agents with MCP and human-in-the-loop, React/TypeScript. Based in Seville, Spain.",
};

export const CONTACT = {
  email: "wuj890312@gmail.com",
  phone: "+34 695 135 544",
  whatsapp: "https://wa.me/34695135544",
  linkedin: "https://www.linkedin.com/in/wilber-ulloa-jorge-868960a0/",
  linkedinLabel: "linkedin.com/in/wilber-ulloa-jorge-868960a0",
};

export const CV = {
  path: "/Wilber_Ulloa_Jorge_CV_EN.pdf",
  downloadName: "Wilber_Ulloa_Jorge_CV.pdf",
};

export const SUMMARY =
  "Fullstack engineer with 8+ years shipping production products end to end — Python (FastAPI, Django) on the backend, React/TypeScript on the frontend, PostgreSQL and AWS underneath. Most recently designed a deterministic menu-scoring system and the LLM agents that fix what it finds at Qamarero, with a proposal layer for safe, reversible publishing. Before that, worked on an enterprise AI agent platform at Woflow, building agent versioning, token/cost observability and an MCP client. Used to owning systems alone: sole developer for 3+ years of a live SaaS whose main clients were Glovo, Uber Eats, Talabat and Just Eat, from AWS infrastructure to UI.";

export const METRICS: Metric[] = [
  { id: "years", value: "8+", label: "years building production products" },
  { id: "users", value: "200k+", label: "users (Fonoma)" },
  { id: "coverage", value: "85%+", label: "test coverage (Fonoma)" },
];

/** Keep "products I've worked on served": these were the employers' clients. */
export const CLIENTS_LINE =
  "Products I've worked on served Glovo, Uber Eats, Talabat and Just Eat (Xmenu) and enterprise clients such as Walmart, DoorDash, Square and Lightspeed (Woflow).";

export const EXPERIENCE: Role[] = [
  {
    id: "qamarero",
    title: "Product Engineer",
    company: "Qamarero",
    location: "Seville (hybrid)",
    dates: "Sep 2026 – Nov 2026",
    context: "Hospitality-tech startup (POS and payments for restaurants)",
    stack: [
      "Python",
      "Django",
      "GraphQL",
      "PostgreSQL",
      "Next.js",
      "OpenAI API",
      "MCP",
      "Docker",
      "pytest",
      "GitHub Actions",
    ],
    bullets: [
      "Designed MenuScore, a deterministic scoring system that audits a restaurant's menu and ranks its biggest gaps: missing images, quality of dish names and descriptions, translation coverage and allergen information.",
      "Designed and built LLM agents to close those gaps, on a ReAct loop with MCP tools over the OpenAI API: a copy agent that rewrites dish names and descriptions and proposes translations into every language the restaurant uses, and a translation agent that translates a full menu — English and Spanish on the free plan regardless of the menu's base language, up to 7 languages on the paid plan — and can be triggered directly from MenuScore.",
      'Designed a generic human-in-the-loop "proposals" layer through which every agent publishes changes safely: per-change human review, publish now or schedule for low-traffic hours, revert, and automatic deprecation when the item was edited manually in the meantime. Built with dependency inversion so any domain can plug into it.',
      "Calibrated MenuScore and the agents' output against a sample of 30 production restaurant menus ahead of the client pilot.",
    ],
  },
  {
    id: "xtremeai",
    title: "Senior Fullstack Engineer",
    company: "XtremeAI (a Woflow company)",
    location: "Seville / remote",
    dates: "Nov 2022 – Apr 2026",
    context:
      "XtremeAI was acquired by Woflow Inc. (San Francisco); I worked on its product and on Woflow's AI agent platform.",
    projects: [
      {
        name: "Xmenu — sole developer",
        stack: [
          "Python",
          "FastAPI",
          "PostgreSQL",
          "pytest",
          "GitHub Actions",
          "React",
          "Vue",
          "AWS (RDS, Elastic Beanstalk, VPC)",
          "web scraping pipelines",
        ],
        bullets: [
          "Only developer on Xmenu, a live SaaS for menu data whose main clients were food-delivery platforms — Glovo, Uber Eats, Talabat and Just Eat — each with separate departments across mainly European markets. Owned everything from AWS infrastructure to the UI alongside one colleague handling clients — no PM and no code review.",
          "Shipped per-client menu data features (allergens, additives, subgroups, options) where every client and regional department configured the same domain differently.",
          "Kept quality with an automated test suite and a staging environment; after a change scoped to one client's configuration regressed others, introduced regression tests covering per-subgroup particularities rather than only the shared path.",
          "Set up a VPC with a NAT Gateway to give the service a fixed egress IP that clients could allow-list.",
          "Ran weekly prioritisation directly with the client-facing colleague, sequencing work by client impact and implementation cost.",
        ],
      },
      {
        name: "Woflow AI agent platform",
        stack: [
          "React",
          "Next.js",
          "TypeScript",
          "LangGraph",
          "MCP SDK",
          "Trigger.dev",
          "TanStack Query",
          "GraphQL",
          "Ruby on Rails",
          "PostgreSQL",
          "Supabase",
          "Storybook",
          "Vitest",
        ],
        bullets: [
          "Worked on a customer-facing product built around LangGraph agent workflows running as Trigger.dev background jobs, used by enterprise clients including Walmart, DoorDash, UberEats, Square and Lightspeed.",
          "Built snapshot-based agent versioning (editable draft, immutable published snapshot, retained history) so clients could compare an agent's behaviour across prompt and configuration versions.",
          "Built the agent configuration UI: clients set up subagents, the documents an agent can use (via Ragie, RAG-as-a-service) and its settings, stored as Postgres tables the agent loads dynamically when it is assembled.",
          "Built an internal dashboard tracking every agent in an organisation — activity, state, token usage and estimated cost per run — after a short comparison of LangSmith and Langfuse against a self-hosted approach.",
          "Implemented an MCP client in a Rust orchestrator service, connecting it to an existing MCP server that exposed each organisation's tools.",
        ],
      },
    ],
  },
  {
    id: "landian",
    title: "Fullstack Developer (part-time contributor)",
    company: "Landian",
    location: "Remote",
    dates: "2024 – 2025",
    stack: ["React", "Next.js", "TypeScript", "Python", "OpenAI API"],
    bullets: [
      "Defined the frontend architecture from scratch for an AI-powered real estate platform connecting buyers and sellers directly.",
      "Integrated the OpenAI API (Python) for automated contract generation and editing, and property address extraction from scraped listing data.",
    ],
  },
  {
    id: "fonoma",
    title: "Fullstack Developer (contractor)",
    company: "Fonoma",
    location: "Remote",
    dates: "Apr 2017 – Oct 2022",
    stack: [
      "React",
      "Next.js",
      "TypeScript",
      "styled-components",
      "Jest",
      "React Testing Library",
      "Python",
      "Django REST Framework",
      "GitHub Actions",
    ],
    bullets: [
      "Led frontend implementation for a telecom/mobile-recharge SaaS with 200,000+ users, in a team of fewer than five frontend engineers owning the full UI surface.",
      "Built and maintained the component library and React/Next.js codebase, keeping the UI consistent as the team scaled.",
      "Established and held 85%+ test coverage with Jest and React Testing Library across five years of continuous delivery.",
      "Contributed backend REST APIs in Python/Django on Google App Engine, and modernised the legacy AngularJS client during the migration to React.",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "ai-agents",
    label: "AI & Agents",
    icon: "/icons/sparkle.svg",
    skills: [
      "AI agents",
      "Generative AI (LLMs)",
      "OpenAI API",
      "tool calling",
      "ReAct agents",
      "Model Context Protocol (MCP)",
      "LangGraph",
      "LangChain",
      "human-in-the-loop flows",
      "deterministic scoring to drive agents",
      "RAG integration (Ragie)",
      "agent versioning",
      "token/cost tracking",
      "prompt engineering",
    ],
  },
  {
    id: "languages",
    label: "Languages",
    icon: "/icons/tags.svg",
    skills: ["Python", "TypeScript", "JavaScript (ES6+)", "SQL", "Ruby"],
  },
  {
    id: "backend",
    label: "Backend & Data",
    icon: "/icons/tools.svg",
    skills: [
      "FastAPI",
      "Django",
      "Django REST Framework",
      "Node.js",
      "Ruby on Rails",
      "PostgreSQL",
      "Supabase",
      "REST & GraphQL APIs",
    ],
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    icon: "/icons/cloud.svg",
    skills: [
      "AWS (RDS, Elastic Beanstalk, VPC / NAT Gateway)",
      "Docker",
      "GitHub Actions (CI/CD)",
      "Google App Engine",
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    icon: "/icons/palette.svg",
    skills: [
      "React",
      "Next.js",
      "TanStack Query",
      "Redux",
      "Tailwind CSS",
      "styled-components",
      "Storybook",
    ],
  },
  {
    id: "testing",
    label: "Testing & Tooling",
    icon: "/icons/lab.svg",
    skills: [
      "pytest",
      "Vitest",
      "Jest",
      "React Testing Library",
      "Trigger.dev",
      "Git",
      "Agile/Scrum",
    ],
  },
];

export const EDUCATION: Education[] = [
  {
    id: "cei-master",
    title: "Master's in Web Programming",
    centerName: "CEI Centro de Estudios de Innovación",
    location: "Seville",
    dates: "Apr 2022 – Oct 2022",
  },
  {
    id: "cujae",
    title:
      "Engineer's Degree, Electronic Engineering (Automation, Robotics & Software Design)",
    centerName: "Instituto Superior Politécnico José Antonio Echeverría",
    location: "Cuba",
    dates: "2008 – 2013",
  },
];

export const LANGUAGES: Language[] = [
  { id: "es", name: "Spanish", level: "native" },
  {
    id: "en",
    name: "English",
    level: "C1, professional working proficiency in daily async-first teams",
  },
];

/**
 * Personal note, not a professional claim — it doesn't come from the CV,
 * so it can't contradict it. Shown in the Preview About section only.
 */
export const BEYOND_THE_CODE =
  "Away from the keyboard I'm usually chasing the perfect espresso — slowly turning a coffee obsession into proper barista skills, one latte-art pour at a time. I'm a huge sports fan: baseball above all (die-hard New York Yankees supporter, still dreaming of a seat at Yankee Stadium) and football, with Real Madrid in my heart. And I don't just watch from the couch — working out and keeping a healthy life are part of the routine.";
