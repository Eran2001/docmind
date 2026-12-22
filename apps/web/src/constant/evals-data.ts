import type { EvalScore } from "@/types/content";

export const EVAL_RUN = {
  title: "Handbook and FAQ basics",
  tag: "Example run",
  question: "Can contractors enroll in the health plan?",
  expected: "No, employees only.",
  generated: "No. The health plan is open to employees only, so contractors can't enroll.",
  reasoning: "Matches the expected answer and is supported by the retrieved passage.",
} as const;

export const EVAL_SCORES: EvalScore[] = [
  { label: "Correctness", value: "0.92", change: "+4%", isUp: true },
  { label: "Faithfulness", value: "0.96", change: "+2%", isUp: true },
  { label: "Retrieval hit rate", value: "1.00", change: "0%", isUp: true },
  { label: "Cost", value: "$0.021", change: "−12%", isUp: true },
];

export const EVAL_POINTS = [
  "Write test questions with known answers, once.",
  "Run them after you change documents or settings.",
  "Every run scores correctness, faithfulness and whether the right document was found, and shows the judge's reasoning.",
  "A usage page shows tokens, requests and cost, so quality never costs you a surprise.",
] as const;
