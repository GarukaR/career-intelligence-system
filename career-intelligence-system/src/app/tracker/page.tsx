"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { loadTracker, updateTrackedStatus } from "@/lib/tracker/storage";
import type { TrackedItem, TrackerStatus } from "@/lib/tracker/types";

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "2-digit" });
}

const statuses: TrackerStatus[] = [
  "draft",
  "ready",
  "applied",
  "follow_up",
  "interview",
  "offer",
  "rejected",
];

export default function TrackerPage() {
  const [items, setItems] = useState<TrackedItem[]>(() => loadTracker());

  const counts = useMemo(() => {
    const m = new Map<TrackerStatus, number>();
    for (const s of statuses) m.set(s, 0);
    for (const it of items) m.set(it.status, (m.get(it.status) ?? 0) + 1);
    return m;
  }, [items]);

  const topGapItems = useMemo(() => {
    const freq = new Map<string, number>();
    for (const it of items) {
      for (const g of it.analysis.gaps) {
        const key = `${g.type}:${g.item}`;
        freq.set(key, (freq.get(key) ?? 0) + 1);
      }
    }
    return [...freq.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([key, n]) => ({ key, n }));
  }, [items]);

  function onChangeStatus(id: string, status: TrackerStatus) {
    updateTrackedStatus(id, status);
    setItems(loadTracker());
  }

  return (
    <main className="max-w-4xl mx-auto px-6 py-10">
      <div className="flex items-baseline justify-between gap-4">
        <h1 className="text-2xl font-semibold">Application Tracker</h1>
        <div className="text-sm">
          <Link className="underline" href="/apply">
            Apply
          </Link>
          <span className="mx-2 text-neutral-400">·</span>
          <Link className="underline" href="/documents">
            Templates
          </Link>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <section className="rounded-lg border p-4">
          <div className="text-sm font-semibold">Dashboard (v1)</div>
          <div className="mt-3 grid gap-2 text-sm">
            {statuses.map((s) => (
              <div key={s} className="flex justify-between">
                <span className="text-neutral-700">{s.replaceAll("_", " ")}</span>
                <span className="font-medium">{counts.get(s) ?? 0}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 text-sm font-semibold">Top recurring gaps</div>
          {topGapItems.length === 0 ? (
            <div className="mt-2 text-sm text-neutral-600">
              No items yet. Analyze a JD on <Link className="underline" href="/apply">/apply</Link> and save it.
            </div>
          ) : (
            <ul className="mt-2 list-disc pl-5 text-sm">
              {topGapItems.map((g) => (
                <li key={g.key}>
                  <span className="font-medium">{g.key}</span>{" "}
                  <span className="text-neutral-600">({g.n})</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="lg:col-span-2 rounded-lg border p-4">
          <div className="text-sm font-semibold">Items</div>
          {items.length === 0 ? (
            <div className="mt-3 text-sm text-neutral-600">
              Nothing saved yet. Go to{" "}
              <Link className="underline" href="/apply">
                Apply
              </Link>{" "}
              to analyze a JD and save it to your tracker.
            </div>
          ) : (
            <div className="mt-3 grid gap-3">
              {items.map((it) => (
                <div key={it.id} className="rounded-md border p-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <div>
                      <div className="font-semibold">
                        {it.company} — {it.roleTitle}
                      </div>
                      <div className="text-xs text-neutral-500">
                        {formatDate(it.createdAt)} · Fit {it.analysis.fitScore}/100
                      </div>
                    </div>
                    <label className="text-sm flex items-center gap-2">
                      <span className="text-neutral-600">Status</span>
                      <select
                        className="rounded-md border px-2 py-1"
                        value={it.status}
                        onChange={(e) =>
                          onChangeStatus(it.id, e.target.value as TrackerStatus)
                        }
                      >
                        {statuses.map((s) => (
                          <option key={s} value={s}>
                            {s.replaceAll("_", " ")}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <details className="mt-3">
                    <summary className="cursor-pointer text-sm text-neutral-700">
                      Show gaps and notes
                    </summary>
                    <div className="mt-2 grid gap-3">
                      <div>
                        <div className="text-xs font-semibold text-neutral-700">
                          Gaps
                        </div>
                        <ul className="mt-1 list-disc pl-5 text-sm">
                          {it.analysis.gaps.slice(0, 6).map((g) => (
                            <li key={`${g.type}:${g.item}`}>
                              <span className="font-medium">{g.item}</span>{" "}
                              <span className="text-neutral-600">({g.type}, {g.priority})</span>
                              <div className="text-neutral-700">{g.suggestion}</div>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-neutral-700">
                          JD excerpt
                        </div>
                        <div className="mt-1 whitespace-pre-wrap text-xs text-neutral-600 max-h-32 overflow-auto border rounded-md p-2 bg-neutral-50">
                          {it.jdText.slice(0, 1200)}
                          {it.jdText.length > 1200 ? "…" : ""}
                        </div>
                      </div>
                    </div>
                  </details>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

