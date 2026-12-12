// Single source of truth for every word on the site.
// Edit this file to update the portfolio; no component changes needed.

export const profile = {
  name: "Amanulla A",
  initials: "AA",
  title: "Senior Lead Full Stack Engineer",
  location: "Dubai, UAE",
  status: "Open to senior and lead roles",
  email: "attingalamanulla@gmail.com",
  linkedin: "https://www.linkedin.com/in/amanullaaman/",
  // Add your GitHub URL to show the GitHub link everywhere, e.g. "https://github.com/your-handle"
  github: "",
  cv: "/Amanulla_A_Resume.pdf",
  languages: ["English", "Hindi", "Malayalam"],
  extras: ["UAE Driving License"],
  summary:
    "I lead the engineering team behind infithra, a cloud HR and payroll platform for companies in the UAE. I own the architecture of its Node.js and TypeScript microservices on PostgreSQL, Redis and AWS, with Angular and Next.js frontends. Before that I spent four years shipping Laravel and Vue.js products, and today I am bringing AI into the product with RAG pipelines and local LLMs.",
  stats: [
    { value: "6+", label: "years shipping production software" },
    { value: "5", label: "platform services I lead" },
    { value: "100+", label: "REST APIs built and maintained" },
    { value: "30%", label: "page load time cut at Honor" },
  ],
};

export type Role = {
  id: string;
  company: string;
  title: string;
  period: string;
  location: string;
  oneLiner: string;
  bullets: string[];
  stack: string[];
};

export const roles: Role[] = [
  {
    id: "infithra-lead",
    company: "infithra (KPI)",
    title: "Senior Lead Full Stack Engineer",
    period: "Jan 2026 – Present",
    location: "Dubai, UAE",
    oneLiner: "Leading the engineering team building a cloud HR and payroll platform.",
    bullets: [
      "Own the architecture of the backend services: Core HR & Payroll, Leave & Attendance, Employee Self-Service, Performance & Recruitment, Shared Services.",
      "Run payroll processing, bulk employee imports and PDF generation through BullMQ job queues on Redis.",
      "Manage the AWS setup (Cognito, S3, RDS) and the shared internal toolkit every service depends on.",
      "Containerise services with Docker and ship them through Jenkins and GitHub Actions CI/CD with SonarQube checks.",
      "Bring AI into the product with RAG pipelines and locally hosted LLMs on Ollama.",
      "Mentor engineers, set coding standards, review code, and run technical interviews and practical coding tests.",
    ],
    stack: ["Node.js", "TypeScript", "PostgreSQL", "Redis", "BullMQ", "AWS", "Docker", "Angular", "Next.js"],
  },
  {
    id: "infithra-dev",
    company: "infithra (KPI)",
    title: "Application Developer",
    period: "May 2024 – Dec 2025",
    location: "Dubai, UAE",
    oneLiner: "Moved from PHP/Laravel to a Node.js microservices stack and built the core modules.",
    bullets: [
      "Built HR, payroll, leave and attendance modules on Node.js, Express, Sequelize and PostgreSQL.",
      "Developed features in the Angular web app and the Next.js Employee Self-Service portal.",
      "Built the NetSuite accounting integration and server-side PDF and report generation.",
      "Set up Redis and BullMQ background processing and wrote Jest unit tests for scheduled reporting.",
    ],
    stack: ["Node.js", "Express", "Sequelize", "PostgreSQL", "Angular", "Next.js", "Jest"],
  },
  {
    id: "honor",
    company: "Honor Holding (HonorFX)",
    title: "Application Developer",
    period: "Sep 2022 – Apr 2024",
    location: "Dubai, UAE",
    oneLiner: "Full stack on the company's CRM and web apps with Laravel, Vue.js and MySQL.",
    bullets: [
      "Led a real-time collaborative task management system; team productivity rose about 25%.",
      "Rebuilt slow pages as Vue.js components, cutting page load time by around 30%.",
      "Tuned MySQL queries and indexes, improving data retrieval times by about 20%.",
      "Built an in-house CRM with staff and client portals on Laravel 9 and Vue.js 3, secured with Laravel Sanctum.",
      "Introduced TypeScript to the frontend and built features from Figma designs.",
    ],
    stack: ["Laravel", "PHP", "Vue.js", "MySQL", "TypeScript"],
  },
  {
    id: "pace",
    company: "PACE Group",
    title: "Software Developer",
    period: "Jul 2020 – Aug 2022",
    location: "Sharjah, UAE",
    oneLiner: "First developer role: the PreparEd K-12 e-learning platform, web and mobile.",
    bullets: [
      "Built and maintained 100+ REST APIs for the PreparEd web and mobile apps.",
      "Designed 30+ reusable web components and role-based access for 8+ user roles.",
      "Fixed 50+ critical bugs and wrote and ran 100+ test procedures across user roles.",
      "Managed version control with Git and deployments on AWS.",
    ],
    stack: ["Laravel", "PHP", "Vue.js", "MySQL", "AWS"],
  },
];

export const education = [
  {
    degree: "Bachelor of Engineering",
    school: "Muslim Association College of Engineering, Venjaramoodu (KTU)",
    period: "2015 – 2019",
    note: "CGPA 8.01",
  },
  {
    degree: "Diploma in Computer Engineering",
    school: "Kerala",
    period: "2012 – 2015",
    note: "CGPA 8.3",
  },
];

// Where each skill is backed by real work. Used by the Skills match step.
export const evidence: Record<string, string> = {
  "Node.js": "Every infithra backend service, 2024 – now",
  TypeScript: "infithra services and frontends; introduced it at Honor",
  "Express.js": "API layer of the infithra services",
  PostgreSQL: "Primary database for all infithra services",
  Redis: "Caching and job queues at infithra",
  BullMQ: "Payroll runs, bulk imports and PDF jobs",
  Microservices: "Five infithra services I own the architecture of",
  "REST APIs": "100+ at PACE, plus every infithra service",
  AWS: "Cognito, S3 and RDS at infithra; deployments at PACE",
  Docker: "Containerised infithra services",
  "CI/CD": "Jenkins and GitHub Actions pipelines with SonarQube",
  Jest: "Unit tests for scheduled reporting",
  Angular: "infithra main web app",
  "Next.js": "infithra Employee Self-Service portal",
  React: "Next.js ESS portal and admin portal",
  "Vue.js": "Honor CRM and PreparEd platform",
  Laravel: "Honor CRM and PreparEd, 2020 – 2024",
  PHP: "Four years of production Laravel",
  MySQL: "Query and index tuning at Honor (~20% faster)",
  "System design": "Architecture owner for the infithra platform",
  "Code review": "Sets the standards the team works to",
  Mentoring: "Leads and grows the infithra engineering team",
  Hiring: "Runs technical interviews and practical coding tests",
  RAG: "RAG pipelines for infithra product features",
  "LLM integration": "Local LLMs on Ollama inside the product",
  "Performance tuning": "30% faster pages, 20% faster queries at Honor",
  Integrations: "NetSuite accounting sync, PDF/report generation",
};

export type HiringProfile = {
  id: string;
  label: string;
  required: string[];
  // Skills a role often asks for that I have not used in production.
  // Kept honest on purpose: recruiters trust a match that is not 100%.
  gaps: string[];
};

export const hiringProfiles: HiringProfile[] = [
  {
    id: "backend",
    label: "Senior Backend Engineer (Node.js)",
    required: ["Node.js", "TypeScript", "Express.js", "PostgreSQL", "Redis", "Microservices", "REST APIs", "AWS", "Docker", "CI/CD", "Jest"],
    gaps: ["Kubernetes"],
  },
  {
    id: "fullstack",
    label: "Lead Full Stack Engineer",
    required: ["Node.js", "TypeScript", "Angular", "Next.js", "React", "PostgreSQL", "REST APIs", "AWS", "System design", "Code review"],
    gaps: [],
  },
  {
    id: "techlead",
    label: "Tech Lead / Engineering Lead",
    required: ["System design", "Microservices", "Code review", "Mentoring", "Hiring", "CI/CD", "AWS", "Node.js"],
    gaps: ["Kubernetes"],
  },
  {
    id: "ai",
    label: "AI Product Engineer",
    required: ["RAG", "LLM integration", "Node.js", "TypeScript", "PostgreSQL", "Integrations"],
    gaps: ["Vector database in production"],
  },
  {
    id: "php",
    label: "Senior Laravel / PHP Developer",
    required: ["Laravel", "PHP", "MySQL", "Vue.js", "REST APIs", "Performance tuning"],
    gaps: [],
  },
];

export type SystemNode = {
  id: string;
  label: string;
  tier: "Clients" | "Edge" | "Services" | "Data & infra";
  did: string;
};

export const systemNodes: SystemNode[] = [
  { id: "web", label: "Angular web app", tier: "Clients", did: "Built HR, payroll and leave features for the main HR admin app." },
  { id: "ess", label: "Next.js ESS portal", tier: "Clients", did: "Built features in the Employee Self-Service portal employees use daily." },
  { id: "admin", label: "Admin portal", tier: "Clients", did: "Internal Next.js portal for platform operations." },
  { id: "auth", label: "AWS Cognito", tier: "Edge", did: "Own the authentication setup shared by every app and service." },
  { id: "toolkit", label: "Shared toolkit", tier: "Edge", did: "Maintain the internal package every service uses for auth, AWS, logging and queues." },
  { id: "payroll", label: "Core HR & Payroll", tier: "Services", did: "Payroll runs, pay periods and rules that block changes to already-processed payroll." },
  { id: "leave", label: "Leave & Attendance", tier: "Services", did: "Leave, time and attendance modules on Node.js and PostgreSQL." },
  { id: "esssvc", label: "ESS service", tier: "Services", did: "APIs behind the self-service portal: requests, approvals, documents." },
  { id: "perf", label: "Performance & Recruitment", tier: "Services", did: "Architecture owner for reviews, goals and hiring workflows." },
  { id: "shared", label: "Shared services", tier: "Services", did: "Reports, notifications, NetSuite sync and scheduled jobs, with Jest tests." },
  { id: "pg", label: "PostgreSQL (RDS)", tier: "Data & infra", did: "Primary data store for every service." },
  { id: "queue", label: "Redis + BullMQ", tier: "Data & infra", did: "Long-running jobs: payroll runs, bulk imports, PDF generation." },
  { id: "s3", label: "S3 documents", tier: "Data & infra", did: "Payslips, HR documents and generated reports." },
  { id: "ci", label: "Docker + CI/CD", tier: "Data & infra", did: "Jenkins and GitHub Actions pipelines with SonarQube quality checks." },
];

export const caseFiles = [
  {
    id: "payroll-queue",
    title: "Payroll that never blocks the app",
    context: "infithra · 2024 – now",
    problem: "Payroll runs, bulk employee imports and PDF payslips are slow, heavy jobs. Running them inside API requests would time out and freeze the product for every HR user.",
    approach: "Moved heavy work onto BullMQ queues on Redis, with workers per job type, and added pay-period rules that reject changes once payroll has been processed.",
    outcome: "HR teams start a run and keep working; processed periods stay correct and auditable.",
    stack: ["Node.js", "BullMQ", "Redis", "PostgreSQL", "S3"],
  },
  {
    id: "php-to-node",
    title: "From Laravel monolith habits to Node.js microservices",
    context: "infithra · 2024 – 2026",
    problem: "Joined with four years of PHP and Laravel, on a platform built as separate Node.js services that all needed to share auth, AWS access and conventions.",
    approach: "Built core modules first, then took ownership of the shared toolkit, CI/CD pipelines and service architecture, and set the code review standards.",
    outcome: "Promoted from Application Developer to Senior Lead Full Stack Engineer in under two years.",
    stack: ["Node.js", "TypeScript", "Docker", "Jenkins", "AWS"],
  },
  {
    id: "honor-perf",
    title: "Making a slow CRM feel fast",
    context: "Honor Holding · 2022 – 2024",
    problem: "Staff and client portals were slow to load and data-heavy screens dragged.",
    approach: "Rebuilt slow pages as Vue.js components and tuned MySQL queries and indexes behind them.",
    outcome: "Around 30% faster page loads and about 20% faster data retrieval.",
    stack: ["Laravel", "Vue.js", "MySQL"],
  },
];
