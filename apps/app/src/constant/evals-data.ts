import type { EvalSetSummary } from "@/types";

/** What the table shows while the real eval sets load. */
export const PLACEHOLDER_EVAL_SETS: EvalSetSummary[] = Array.from({ length: 3 }, (_, index) => ({
  id: `placeholder-${index}`,
  name: "Loading the eval set name",
  description: "Loading the description",
  collectionId: "",
  collectionName: "Loading collection",
  questionCount: 12,
  lastRun: { avgCorrectness: 0.9, finishedAt: "2026-01-01T00:00:00Z" },
}));

export const ANY_DOCUMENT = "any";
