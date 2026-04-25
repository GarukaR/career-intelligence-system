import type { CoverLetterV1, CvContentV1, ProfileHeader } from "./types";

export const exampleHeader: ProfileHeader = {
  fullName: "Your Name",
  targetTitle: "Junior Full-Stack Developer",
  location: "Sydney, AU",
  email: "you@email.com",
  phone: "+61 000 000 000",
  links: {
    github: "github.com/yourname",
    linkedin: "linkedin.com/in/yourname",
    portfolio: "yourname.dev",
  },
};

export const exampleCv: CvContentV1 = {
  summaryLines: [
    "Built full-stack web apps with Next.js, TypeScript, and Postgres, focused on clean UX and reliable backend APIs.",
    "Strong fundamentals in React, Node.js, SQL, and testing; comfortable shipping end-to-end features.",
    "Seeking a junior role where I can contribute quickly and grow through mentorship and code reviews.",
  ],
  skillsByCategory: {
    Languages: ["TypeScript", "JavaScript", "SQL"],
    Frontend: ["React", "Next.js", "Tailwind"],
    Backend: ["Node.js", "REST APIs"],
    Databases: ["Postgres"],
    Testing: ["Playwright", "Jest (basic)"],
    Tools: ["Git", "Docker (learning)"],
  },
  projects: [
    {
      name: "Career Intelligence System",
      stack: "Next.js, TypeScript, Postgres, Playwright",
      bullets: [
        "Rendered deterministic, ATS-safe CV and cover letter PDFs from structured JSON templates to ensure consistent formatting.",
        "Implemented job description analysis and gap tracking to improve alignment across applications over time.",
        "Designed a simple application tracker to measure response rates and highlight the highest-impact skill gaps.",
      ],
      repoUrl: "github.com/yourname/career-intelligence-system",
    },
  ],
  education: [
    {
      degree: "Bachelor of Software Development",
      institution: "Your University",
      details: "Graduated 2025 · Relevant coursework: Web Development, Databases, Software Engineering",
    },
  ],
};

export const exampleCover: CoverLetterV1 = {
  dateText: "26 Apr 2026",
  company: "Example Company",
  roleTitle: "Junior Software Engineer",
  greeting: "Hiring team",
  whyLines: [
    "I’m applying because this role focuses on building customer-facing features with a strong engineering baseline.",
    "I’m excited by teams that value code quality, testing, and shipping iteratively.",
  ],
  proofBullets: [
    "Built a Next.js + Postgres app end-to-end, including schema design and server-side PDF generation for consistent documents.",
    "Translated requirements into clean UI flows and APIs, iterating quickly while keeping implementations maintainable.",
    "Used testing and automation to reduce manual effort and improve reliability (Playwright, structured validation).",
  ],
  closeLines: [
    "I’d welcome the chance to walk through my projects and discuss how I can contribute as a junior engineer.",
    "I’m available to interview immediately and can start as soon as required.",
    "Thank you for your time and consideration.",
  ],
};

