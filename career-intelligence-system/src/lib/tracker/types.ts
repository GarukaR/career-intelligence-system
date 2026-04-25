export type TrackerStatus =
  | "draft"
  | "ready"
  | "applied"
  | "follow_up"
  | "interview"
  | "offer"
  | "rejected";

export type TrackedItem = {
  id: string;
  createdAt: string; // ISO
  company: string;
  roleTitle: string;
  status: TrackerStatus;
  jdText: string;
  analysis: {
    fitScore: number;
    strengths: string[];
    weaknesses: string[];
    gaps: Array<{
      type: "missing_skill" | "missing_evidence" | "wording_mismatch";
      item: string;
      suggestion: string;
      priority: "low" | "medium" | "high";
    }>;
  };
};

