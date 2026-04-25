export type DocLinks = {
  github?: string;
  linkedin?: string;
  portfolio?: string;
};

export type ProfileHeader = {
  fullName: string;
  targetTitle: string;
  location: string;
  email: string;
  phone: string;
  links?: DocLinks;
};

export type CvContentV1 = {
  summaryLines: string[]; // 2-3 lines
  skillsByCategory: Partial<
    Record<
      | "Languages"
      | "Frontend"
      | "Backend"
      | "Databases"
      | "Testing"
      | "Tools",
      string[]
    >
  >;
  projects: Array<{
    name: string;
    stack: string;
    bullets: string[];
    repoUrl?: string;
    liveUrl?: string;
  }>;
  education?: Array<{
    degree: string;
    institution: string;
    details?: string;
  }>;
};

export type CoverLetterV1 = {
  dateText: string; // e.g. "26 Apr 2026"
  company: string;
  roleTitle: string;
  greeting: string; // e.g. "Hiring team"
  whyLines: string[];
  proofBullets: string[];
  closeLines: string[];
};

