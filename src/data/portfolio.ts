export const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof NAV)[number]["id"];

/** Technologies shown in the home constellation. */
export const CONSTELLATION = [
  "C++",
  "Python",
  "JavaScript",
  "React",
  "Node.js",
  "Next.js",
  "SQL",
  "AI",
] as const;

export type Skill = {
  name: string;
  use: string;
  /** project slugs this skill is used in */
  projects: string[];
};

export const SKILL_GROUPS: { group: string; items: Skill[] }[] = [
  {
    group: "Programming",
    items: [
      { name: "Python", use: "Scripts, automation glue and working with AI APIs.", projects: ["insight-bot", "flow-desk"] },
      { name: "JavaScript", use: "The language behind everything I ship on the web.", projects: ["studio-site", "insight-bot", "flow-desk"] },
    ],
  },
  {
    group: "Frontend",
    items: [
      { name: "HTML", use: "Semantic structure — the base of every interface.", projects: ["studio-site"] },
      { name: "CSS", use: "Layout, motion and design systems without heavy libraries.", projects: ["studio-site"] },
      { name: "React", use: "Component architecture for interactive product UIs.", projects: ["studio-site", "flow-desk"] },
      { name: "Next.js", use: "Routing, rendering and deploying full stack apps.", projects: ["studio-site"] },
    ],
  },
  {
    group: "Backend",
    items: [
      { name: "Node.js", use: "APIs, server logic and connecting services together.", projects: ["insight-bot", "flow-desk"] },
      { name: "REST APIs", use: "Designing endpoints that the frontend can trust.", projects: ["insight-bot", "flow-desk"] },
    ],
  },
  {
    group: "Database",
    items: [{ name: "SQL", use: "Schemas, queries and keeping data honest.", projects: ["flow-desk"] }],
  },
  {
    group: "AI & Automation",
    items: [
      { name: "AI APIs", use: "Adding language models into real product features.", projects: ["insight-bot"] },
      { name: "AI-assisted dev", use: "Building and shipping ideas fast, then hardening them.", projects: ["studio-site", "insight-bot", "flow-desk"] },
    ],
  },
];

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  overview: string;
  problem: string;
  solution: string;
  stack: string[];
  development: string;
  result: string;
  github?: string;
  live?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "creative-portfolio",
    name: "Creative Portfolio",
    tagline: "A premium portfolio experience with motion and storytelling",
    overview: "A premium portfolio website crafted to feel editorial and immersive while still staying fast and easy to navigate.",
    problem: "A personal brand needs to feel distinctive and memorable without looking like a template or a generic agency site.",
    solution:
      "A layered interface with rich typography, glass panels, 3D motion details, and a clear narrative flow that feels tailored to the work.",
    stack: ["React", "Vite", "Motion", "Tailwind"],
    development:
      "The experience was designed around gestures, composition and contrast — each section is structured to make the portfolio feel like a living story rather than a static grid.",
    result: "The result is a visual identity that feels high-end, memorable and polished enough to make the work stand out on first glance.",
  },
  {
    slug: "ai-mvp",
    name: "AI MVP",
    tagline: "A focused AI product that turns raw data into useful answers",
    overview: "A lightweight AI product built to help users extract insight from documents, prompts and fragmented information quickly.",
    problem: "Teams lose time digging through long files, scattered notes and repetitive research tasks instead of making decisions.",
    solution: "A retrieval-first AI workflow that summarizes context, answers targeted questions and keeps the interaction clear and useful.",
    stack: ["Node.js", "Python", "AI APIs", "React"],
    development:
      "The product was shaped around trust and clarity: relevant context, clean prompting, and a simple experience that keeps user attention on the answer instead of the tooling.",
    result: "It gave the concept a strong MVP foundation with fast validation, meaningful user value and a clear path to product expansion.",
  },
];

export const LINKS = {
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
  email: "mailto:hello@adityasharma.dev",
} as const;
