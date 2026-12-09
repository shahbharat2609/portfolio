// All site content lives here. Edit this file to update the portfolio.

export type Project = {
  name: string;
  tag: string;
  summary: string;
  stack: string[];
  href?: string;
};

export type Experience = {
  period: string;
  role: string;
  org: string;
  place?: string;
  detail: string;
  badge?: string;
};

export type SkillGroup = {
  group: string;
  note: string;
  items: string[];
  featured: string[];
};

export const site = {
  name: "Bharat Shah",
  firstName: "Bharat",
  role: "AI & Full-Stack Developer",
  email: "shahbharat2609@gmail.com",
  city: "Mohali, India",
  // Portrait in /public, shown in the hero and the intro.
  photo: "/bharat.jpg",
  links: {
    linkedin: "https://www.linkedin.com/in/shahbharat260901/",
    github: "https://github.com/shahbharat2609",
  },
  taglines: ["AI & FULL-STACK DEVELOPMENT", "RAG · SEMANTIC SEARCH", "WEB · MOBILE · SERVERLESS"],
  current: {
    company: "Sifars",
    title: "Software Development Engineer I",
  },
  // Bold segments are wrapped in **double asterisks**.
  pitch:
    "I build **AI-powered web and mobile apps**, with **RAG and semantic search** on Python and Supabase backends.",
  skills: [
    {
      group: "AI & Machine Learning",
      note: "RAG pipelines, embeddings & semantic search",
      items: ["RAG", "Embeddings", "Semantic Search", "Pinecone", "OpenAI API", "LangChain", "Prompt Engineering"],
      featured: ["RAG", "Pinecone", "OpenAI API"],
    },
    {
      group: "Languages & Frameworks",
      note: "Web and mobile apps, REST APIs",
      items: ["Python", "TypeScript", "JavaScript", "Dart", "React", "Vite", "Tailwind CSS", "Flutter", "Node.js", "Express.js", "FastAPI"],
      featured: ["TypeScript", "React", "Python", "Flutter"],
    },
    {
      group: "Tools, Databases & Cloud",
      note: "Serverless backends, testing, delivery",
      items: ["PostgreSQL", "Firestore", "MongoDB", "MySQL", "Supabase", "Firebase", "Git", "Azure DevOps", "Playwright", "Figma"],
      featured: ["PostgreSQL", "Supabase", "Playwright"],
    },
  ] satisfies SkillGroup[],
  projects: [
    {
      name: "AI Legal Case Management",
      tag: "RAG · Legal tech",
      summary:
        "RAG and semantic search over case notes in Pinecone, an OpenAI client assistant, Office 365 calendar and Filevine integrations.",
      stack: ["Python", "Supabase", "Pinecone", "OpenAI"],
    },
    {
      name: "Construction Marketplace",
      tag: "Workforce · Microservices",
      summary:
        "Job posting, material bidding, schedules and leave requests as microservices, covered by Playwright test suites.",
      stack: ["Node.js", "Microservices", "Playwright"],
    },
    {
      name: "Savings Rewards App",
      tag: "Rewards · Mobile + admin",
      summary:
        "React admin for rewards and sweepstakes, Firebase Cloud Functions, and a Flutter app shipped with RevenueCat purchases.",
      stack: ["React", "Firebase", "Flutter"],
    },
    {
      name: "Freight & Accounting",
      tag: "Logistics · Professional services",
      summary:
        "Driver onboarding and shipment reassignment for freight; client intake, bookkeeping and tax workflows for an accounting firm.",
      stack: ["React", "TypeScript", "Playwright"],
    },
  ] satisfies Project[],
  experience: [
    {
      period: "May 2025 – Present",
      role: "Software Development Engineer I",
      org: "Sifars",
      place: "Mohali",
      detail: "Web and mobile apps for clients with React, TypeScript, Python and Flutter, plus AI features: RAG, Pinecone and OpenAI.",
      badge: "Current role",
    },
    {
      period: "Sep 2024 – Feb 2025",
      role: "Freelance Developer",
      org: "Chordia Wealth Management",
      place: "Bangalore · Remote",
      detail: "Built the frontend and admin panel of BLAUNK, a B2B lead-generation platform, in React and TypeScript.",
    },
    {
      period: "Jan 2024 – Sep 2024",
      role: "Software Intern",
      org: "Edios Global",
      place: "Chandigarh",
      detail: "REST APIs with Node.js, Express, MongoDB and MySQL, including Twilio OTP verification.",
    },
    {
      period: "2022 – 2025",
      role: "Master of Computer Applications",
      org: "Panjab University",
      place: "Chandigarh",
      detail: "Department of Computer Science and Applications. 68.28%.",
    },
  ] satisfies Experience[],
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];
