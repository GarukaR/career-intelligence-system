import "server-only";

import { z } from "zod";

import { extractFirstJsonObject, safeJsonParse } from "./json";
import { getAiClient } from "./provider";
import {
  CoverLetterSchema,
  CvContentSchema,
  FitGapSchema,
  RequirementsSchema,
  type CoverLetter,
  type CvContent,
  type FitGap,
  type Requirements,
} from "./schemas";

async function runJsonStep<T extends z.ZodTypeAny>(args: {
  system: string;
  prompt: string;
  schema: T;
}): Promise<z.infer<T>> {
  const ai = getAiClient();
  const raw = await ai.generateJson({ system: args.system, prompt: args.prompt });
  const jsonText = extractFirstJsonObject(raw) ?? raw;
  const parsed = safeJsonParse<unknown>(jsonText);
  if (!parsed.ok) throw new Error(`AI returned invalid JSON: ${parsed.error}`);
  return args.schema.parse(parsed.value);
}

export async function analyzeAndGenerate(args: {
  jdText: string;
  profile: {
    header: {
      fullName: string;
      targetTitle: string;
      location: string;
      email: string;
      phone: string;
      links?: { github?: string; linkedin?: string; portfolio?: string };
    };
    skills: Record<string, string[]>;
    projects: Array<{ name: string; stack: string; bullets: string[]; repoUrl?: string; liveUrl?: string }>;
    education?: Array<{ degree: string; institution: string; details?: string }>;
  };
  company?: string;
  roleTitleHint?: string;
}): Promise<{
  requirements: Requirements;
  fitGap: FitGap;
  cv: CvContent;
  cover: CoverLetter;
}> {
  const jd = args.jdText.trim();

  const requirements = await runJsonStep({
    system:
      "You extract structured requirements from a job description. Output ONLY JSON. Do not add markdown.",
    prompt: `Job description:\n${jd}\n\nReturn JSON with keys: roleTitle, seniority, responsibilities[], mustHaveSkills[], niceToHaveSkills[], keywords[].`,
    schema: RequirementsSchema,
  });

  const fitGap = await runJsonStep({
    system:
      "You are a career coach. Compare the candidate profile to the job requirements. Output ONLY JSON. No markdown.",
    prompt: `Job requirements JSON:\n${JSON.stringify(requirements)}\n\nCandidate profile header:\n${JSON.stringify(
      args.profile.header,
    )}\n\nCandidate skills by category:\n${JSON.stringify(
      args.profile.skills,
    )}\n\nCandidate projects:\n${JSON.stringify(
      args.profile.projects,
    )}\n\nReturn JSON: fitScore (0-100), strengths[], weaknesses[], gaps[{type,item,suggestion,priority}], nextBestActions[].`,
    schema: FitGapSchema,
  });

  const cv = await runJsonStep({
    system:
      "You write concise, ATS-safe resume content. Use bullets only. Never invent experience. Output ONLY JSON.",
    prompt: `Job requirements JSON:\n${JSON.stringify(requirements)}\n\nCandidate profile header:\n${JSON.stringify(
      args.profile.header,
    )}\n\nCandidate skills by category:\n${JSON.stringify(
      args.profile.skills,
    )}\n\nCandidate projects (source of truth):\n${JSON.stringify(
      args.profile.projects,
    )}\n\nConstraints:\n- summaryLines: 2-3 lines\n- project bullets: max 4 per project\nReturn JSON matching schema exactly.`,
    schema: CvContentSchema,
  });

  const cover = await runJsonStep({
    system:
      "You write a short, structured cover letter. Never invent experience. Output ONLY JSON.",
    prompt: `Job requirements JSON:\n${JSON.stringify(requirements)}\n\nCandidate header:\n${JSON.stringify(
      args.profile.header,
    )}\n\nCandidate projects:\n${JSON.stringify(
      args.profile.projects,
    )}\n\nCompany: ${args.company ?? "Company"}\nRole title: ${
      args.roleTitleHint ?? requirements.roleTitle
    }\n\nConstraints:\n- whyLines 1-3\n- proofBullets 1-3 (each references a real project)\n- closeLines 1-3\nReturn JSON matching schema exactly.`,
    schema: CoverLetterSchema,
  });

  return { requirements, fitGap, cv, cover };
}

