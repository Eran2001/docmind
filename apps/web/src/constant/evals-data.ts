export interface ExampleMetric {
  name: string;
  value: string;
  change: string;
  /** Flat changes read as neutral, the rest as good. */
  isFlat: boolean;
}

/** An example run, labelled as one on the page. */
export const EXAMPLE_METRICS: ExampleMetric[] = [
  { name: "Correctness", value: "0.92", change: "+4%", isFlat: false },
  { name: "Faithfulness", value: "0.96", change: "+2%", isFlat: false },
  { name: "Retrieval hit rate", value: "1.00", change: "0%", isFlat: true },
  { name: "Cost", value: "$0.021", change: "−12%", isFlat: false },
];

export const EVAL_POINTS = [
  "Write test questions with known answers, once.",
  "Run them after you change documents or settings.",
  "Every run scores correctness, faithfulness and whether the right document was found, and shows the judge's reasoning.",
  "A usage page shows tokens, requests and cost, so quality never costs you a surprise.",
] as const;
