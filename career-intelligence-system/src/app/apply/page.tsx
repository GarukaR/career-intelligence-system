"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { addTrackedItem } from "@/lib/tracker/storage";
import type { TrackedItem } from "@/lib/tracker/types";

type AnalyzeResponse = {
  requirements: { roleTitle: string };
  fitGap: TrackedItem["analysis"] & { fitScore: number };
  cv: unknown;
  cover: unknown;
};

function uid() {
  return crypto.randomUUID();
}

export default function ApplyPage() {
  const [company, setCompany] = useState("");
  const [roleTitle, setRoleTitle] = useState("");
  const [jdText, setJdText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalyzeResponse | null>(null);

  const canAnalyze = jdText.trim().length >= 40 && !loading;

  const topGaps = useMemo(() => {
    if (!result) return [];
    return [...result.fitGap.gaps]
      .sort((a, b) => (a.priority < b.priority ? 1 : -1))
      .slice(0, 3);
  }, [result]);

  async function onAnalyze() {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          jdText,
          company: company || undefined,
          roleTitleHint: roleTitle || undefined,
        }),
      });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `Request failed (${res.status})`);
      }
      const data = (await res.json()) as AnalyzeResponse;
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  function onSaveToTracker() {
    if (!result) return;
    const item: TrackedItem = {
      id: uid(),
      createdAt: new Date().toISOString(),
      company: company || "Company",
      roleTitle: roleTitle || result.requirements.roleTitle,
      status: "draft",
      jdText,
      analysis: {
        fitScore: result.fitGap.fitScore,
        strengths: result.fitGap.strengths ?? [],
        weaknesses: result.fitGap.weaknesses ?? [],
        gaps: result.fitGap.gaps ?? [],
      },
    };
    addTrackedItem(item);
  }

  return (
    <main className="max-w-3xl mx-auto px-6 py-10">
      <div className="flex items-baseline justify-between gap-4">
        <h1 className="text-2xl font-semibold">Apply (Analyze JD)</h1>
        <div className="text-sm">
          <Link className="underline" href="/tracker">
            Tracker
          </Link>
          <span className="mx-2 text-neutral-400">·</span>
          <Link className="underline" href="/documents">
            Templates
          </Link>
        </div>
      </div>

      <div className="mt-6 grid gap-4">
        <div className="grid gap-2 sm:grid-cols-2">
          <label className="grid gap-1 text-sm">
            <span className="text-neutral-600">Company</span>
            <input
              className="rounded-md border px-3 py-2"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g. Atlassian"
            />
          </label>
          <label className="grid gap-1 text-sm">
            <span className="text-neutral-600">Role title</span>
            <input
              className="rounded-md border px-3 py-2"
              value={roleTitle}
              onChange={(e) => setRoleTitle(e.target.value)}
              placeholder="e.g. Junior Full-Stack Developer"
            />
          </label>
        </div>

        <label className="grid gap-1 text-sm">
          <span className="text-neutral-600">Job description (paste)</span>
          <textarea
            className="min-h-44 rounded-md border px-3 py-2 font-mono text-xs"
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
            placeholder="Paste the JD text here…"
          />
        </label>

        <div className="flex items-center gap-3">
          <button
            className="rounded-md bg-black text-white px-4 py-2 text-sm disabled:opacity-50"
            onClick={onAnalyze}
            disabled={!canAnalyze}
          >
            {loading ? "Analyzing…" : "Analyze"}
          </button>

          {result && (
            <button
              className="rounded-md border px-4 py-2 text-sm hover:bg-neutral-50"
              onClick={onSaveToTracker}
            >
              Save to tracker
            </button>
          )}
        </div>

        {error && (
          <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 whitespace-pre-wrap">
            {error}
          </div>
        )}

        {result && (
          <div className="rounded-lg border p-5">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <div className="text-sm text-neutral-600">Fit score</div>
                <div className="text-3xl font-semibold">
                  {result.fitGap.fitScore}/100
                </div>
              </div>
              <div className="text-sm text-neutral-600">
                Role:{" "}
                <span className="text-neutral-900">
                  {result.requirements.roleTitle}
                </span>
              </div>
            </div>

            <div className="mt-5 grid gap-4">
              <div>
                <div className="text-sm font-semibold">Top gaps</div>
                <ul className="mt-2 list-disc pl-5 text-sm">
                  {topGaps.map((g) => (
                    <li key={`${g.type}:${g.item}`}>
                      <span className="font-medium">{g.item}</span>{" "}
                      <span className="text-neutral-600">({g.type})</span>
                      <div className="text-neutral-700">{g.suggestion}</div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="text-xs text-neutral-500">
                Note: this MVP runs in <span className="font-mono">mock</span>{" "}
                mode unless you set{" "}
                <span className="font-mono">AI_PROVIDER=openai</span> and an API
                key.
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

