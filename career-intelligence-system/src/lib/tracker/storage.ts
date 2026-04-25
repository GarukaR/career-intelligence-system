import type { TrackedItem, TrackerStatus } from "./types";

const KEY = "cis.tracker.v1";

function safeParse(json: string): TrackedItem[] {
  try {
    const v = JSON.parse(json) as unknown;
    return Array.isArray(v) ? (v as TrackedItem[]) : [];
  } catch {
    return [];
  }
}

export function loadTracker(): TrackedItem[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(KEY);
  if (!raw) return [];
  return safeParse(raw);
}

export function saveTracker(items: TrackedItem[]) {
  window.localStorage.setItem(KEY, JSON.stringify(items));
}

export function addTrackedItem(item: TrackedItem) {
  const items = loadTracker();
  saveTracker([item, ...items]);
}

export function updateTrackedStatus(id: string, status: TrackerStatus) {
  const items = loadTracker();
  saveTracker(items.map((it) => (it.id === id ? { ...it, status } : it)));
}

