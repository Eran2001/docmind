import type { UsageKind } from "@/types";
import type { UsageRange } from "@/config/constants";

export const RANGE_LONG: Record<UsageRange, string> = {
  7: "last 7 days",
  30: "last 30 days",
  90: "last 90 days",
};

/** What each kind of model call is for. `shade` is how strong its colour is in the cost bar. */
export const KIND_META: Record<UsageKind, { name: string; desc: string; shade: number }> = {
  answer: { name: "Answer", desc: "Generating responses", shade: 1 },
  embed: { name: "Embed", desc: "Indexing chunks & queries", shade: 0.55 },
  judge: { name: "Judge", desc: "Eval grading", shade: 0.32 },
  rerank: { name: "Rerank", desc: "Ordering search results", shade: 0.24 },
  rewrite: { name: "Rewrite", desc: "Query rewriting", shade: 0.16 },
};

export const KIND_ORDER: UsageKind[] = ["answer", "embed", "judge", "rerank", "rewrite"];
