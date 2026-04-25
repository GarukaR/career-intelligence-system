import { NextResponse } from "next/server";

import { analyzeAndGenerate } from "@/lib/ai/pipeline";
import { exampleCover, exampleCv, exampleHeader } from "@/lib/docTemplates/v1/example";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as
    | {
        jdText?: string;
        company?: string;
        roleTitleHint?: string;
        profile?: {
          header: typeof exampleHeader;
          skills: typeof exampleCv.skillsByCategory;
          projects: typeof exampleCv.projects;
          education?: typeof exampleCv.education;
        };
      }
    | null;

  const jdText = body?.jdText?.trim();
  if (!jdText) {
    return NextResponse.json(
      { error: "jdText is required" },
      { status: 400 },
    );
  }

  const profile = body?.profile ?? {
    header: exampleHeader,
    skills: exampleCv.skillsByCategory,
    projects: exampleCv.projects,
    education: exampleCv.education,
  };

  const result = await analyzeAndGenerate({
    jdText,
    company: body?.company ?? exampleCover.company,
    roleTitleHint: body?.roleTitleHint ?? exampleCover.roleTitle,
    profile: {
      header: profile.header,
      skills: profile.skills,
      projects: profile.projects,
      education: profile.education,
    },
  });

  return NextResponse.json(result, { headers: { "cache-control": "no-store" } });
}

