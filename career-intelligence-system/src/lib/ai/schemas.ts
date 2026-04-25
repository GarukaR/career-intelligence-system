import { z } from "zod";

export const RequirementsSchema = z.object({
  roleTitle: z.string().min(1),
  seniority: z
    .enum(["intern", "junior", "mid", "senior", "unknown"])
    .default("unknown"),
  responsibilities: z.array(z.string()).default([]),
  mustHaveSkills: z.array(z.string()).default([]),
  niceToHaveSkills: z.array(z.string()).default([]),
  keywords: z.array(z.string()).default([]),
});

export const FitGapSchema = z.object({
  fitScore: z.number().int().min(0).max(100),
  strengths: z.array(z.string()).default([]),
  weaknesses: z.array(z.string()).default([]),
  gaps: z.array(
    z.object({
      type: z.enum(["missing_skill", "missing_evidence", "wording_mismatch"]),
      item: z.string().min(1),
      suggestion: z.string().min(1),
      priority: z.enum(["low", "medium", "high"]).default("medium"),
    }),
  ),
  nextBestActions: z.array(z.string()).default([]),
});

export const CvContentSchema = z.object({
  summaryLines: z.array(z.string()).min(1).max(3),
  skillsByCategory: z.object({
    Languages: z.array(z.string()).default([]),
    Frontend: z.array(z.string()).default([]),
    Backend: z.array(z.string()).default([]),
    Databases: z.array(z.string()).default([]),
    Testing: z.array(z.string()).default([]),
    Tools: z.array(z.string()).default([]),
  }),
  projects: z.array(
    z.object({
      name: z.string().min(1),
      stack: z.string().min(1),
      bullets: z.array(z.string()).min(1).max(4),
      repoUrl: z.string().optional(),
      liveUrl: z.string().optional(),
    }),
  ),
  education: z
    .array(
      z.object({
        degree: z.string().min(1),
        institution: z.string().min(1),
        details: z.string().optional(),
      }),
    )
    .optional(),
});

export const CoverLetterSchema = z.object({
  dateText: z.string().min(1),
  company: z.string().min(1),
  roleTitle: z.string().min(1),
  greeting: z.string().min(1),
  whyLines: z.array(z.string()).min(1).max(3),
  proofBullets: z.array(z.string()).min(1).max(3),
  closeLines: z.array(z.string()).min(1).max(3),
});

export type Requirements = z.infer<typeof RequirementsSchema>;
export type FitGap = z.infer<typeof FitGapSchema>;
export type CvContent = z.infer<typeof CvContentSchema>;
export type CoverLetter = z.infer<typeof CoverLetterSchema>;

