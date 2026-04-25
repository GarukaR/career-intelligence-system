import "server-only";

import OpenAI from "openai";

export type AiProviderName = "mock" | "openai";

export type AiClient = {
  generateJson(args: {
    system: string;
    prompt: string;
  }): Promise<string>;
};

class MockAiClient implements AiClient {
  async generateJson({ prompt }: { system: string; prompt: string }) {
    // Deterministic fallback so the app works without keys.
    // The pipeline will validate and clamp lengths.
    const lower = prompt.toLowerCase();
    const roleTitle =
      lower.includes("full") && lower.includes("stack")
        ? "Full-Stack Developer"
        : "Software Engineer";

    if (prompt.includes("Return JSON: fitScore")) {
      return JSON.stringify(
        {
          fitScore: 72,
          strengths: ["React + Node fundamentals", "End-to-end project experience"],
          weaknesses: ["Limited production experience", "Needs stronger testing evidence"],
          gaps: [
            {
              type: "missing_evidence",
              item: "Automated testing",
              suggestion:
                "Add 2-3 Playwright tests for core flows and mention coverage in a project bullet.",
              priority: "high",
            },
            {
              type: "missing_skill",
              item: "Docker",
              suggestion:
                "Containerize one project with a Dockerfile + compose for Postgres, then add it to Tools/Skills.",
              priority: "medium",
            },
          ],
          nextBestActions: [
            "Tighten project bullets to include outcomes and scale (users, latency, time saved).",
            "Add 2-3 tests and reference them as evidence in the CV.",
          ],
        },
        null,
        2,
      );
    }

    if (
      prompt.includes("Return JSON matching schema exactly.") &&
      (prompt.includes("summaryLines") || prompt.includes("project bullets"))
    ) {
      return JSON.stringify(
        {
          summaryLines: [
            "Built full-stack web apps with Next.js, TypeScript, and Postgres, focused on reliable APIs and clean UX.",
            "Strong fundamentals in React, Node.js, SQL, and testing; comfortable shipping end-to-end features.",
            "Seeking a junior role where I can contribute quickly and grow through mentorship and code reviews.",
          ],
          skillsByCategory: {
            Languages: ["TypeScript", "JavaScript", "SQL"],
            Frontend: ["React", "Next.js", "Tailwind"],
            Backend: ["Node.js", "REST APIs"],
            Databases: ["Postgres"],
            Testing: ["Playwright"],
            Tools: ["Git"],
          },
          projects: [
            {
              name: "Career Intelligence System",
              stack: "Next.js, TypeScript, Postgres, Playwright",
              bullets: [
                "Rendered deterministic, ATS-safe CV and cover letter PDFs from structured JSON templates for consistent formatting.",
                "Implemented schema validation to prevent malformed AI output from reaching document templates.",
                "Built a job analysis flow that identifies gaps and suggests next actions to improve future applications.",
              ],
              repoUrl: "github.com/yourname/career-intelligence-system",
            },
          ],
          education: [
            {
              degree: "Bachelor of Software Development",
              institution: "Your University",
              details: "Graduated 2025",
            },
          ],
        },
        null,
        2,
      );
    }

    if (
      prompt.includes("Return JSON matching schema exactly.") &&
      (prompt.includes("proofBullets") || prompt.includes("whyLines"))
    ) {
      return JSON.stringify(
        {
          dateText: "26 Apr 2026",
          company: "Company",
          roleTitle: roleTitle,
          greeting: "Hiring team",
          whyLines: [
            "I’m applying because this role aligns with building customer-facing features backed by strong engineering fundamentals.",
            "I’m excited by teams that value shipping iteratively while maintaining code quality and reliability.",
          ],
          proofBullets: [
            "Built a Next.js + Postgres app end-to-end, including schema design and deterministic PDF exports for consistent documents.",
            "Translated requirements into clean UI flows and APIs, iterating quickly while keeping implementations maintainable.",
            "Used automation and validation to reduce manual work and improve reliability (Playwright, schema validation).",
          ],
          closeLines: [
            "I’d welcome the chance to walk through my projects and discuss how I can contribute as a junior engineer.",
            "I’m available to interview immediately and can start as soon as required.",
            "Thank you for your time and consideration.",
          ],
        },
        null,
        2,
      );
    }

    return JSON.stringify(
      {
        roleTitle,
        seniority: "junior",
        responsibilities: [
          "Build and maintain product features.",
          "Collaborate in a small team.",
        ],
        mustHaveSkills: ["JavaScript", "React", "Node.js"],
        niceToHaveSkills: ["Postgres", "Testing"],
        keywords: ["react", "node", "api", "typescript"],
      },
      null,
      2,
    );
  }
}

class OpenAiClient implements AiClient {
  private client: OpenAI;
  private model: string;

  constructor(apiKey: string, model: string) {
    this.client = new OpenAI({ apiKey });
    this.model = model;
  }

  async generateJson({ system, prompt }: { system: string; prompt: string }) {
    const resp = await this.client.chat.completions.create({
      model: this.model,
      messages: [
        { role: "system", content: system },
        { role: "user", content: prompt },
      ],
      temperature: 0.2,
    });
    return resp.choices[0]?.message?.content ?? "";
  }
}

export function getAiClient(): AiClient {
  const provider = (process.env.AI_PROVIDER ?? "mock") as AiProviderName;
  if (provider === "openai") {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return new MockAiClient();
    const model = process.env.OPENAI_MODEL ?? "gpt-4o-mini";
    return new OpenAiClient(apiKey, model);
  }
  return new MockAiClient();
}

