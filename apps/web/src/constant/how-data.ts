import type { Step } from "@/types/content";

export const HOW_STEPS: Step[] = [
  {
    number: "01",
    title: "Add your documents",
    text: "Make a collection for one topic, then drag in PDFs, Word files, text or Markdown, or paste a web page address. Each file is read in the background and says Ready when it can be asked about.",
  },
  {
    number: "02",
    title: "Ask in plain language",
    text: "Ask the way you would ask a colleague, then follow up. DocMind finds the passages that matter and writes the answer from those passages only.",
  },
  {
    number: "03",
    title: "Check the source",
    text: "Every claim carries a numbered citation. Open one to read the exact passage and its page, highlighted in place. If the documents don't hold the answer, you read exactly that.",
  },
];

export const SEARCH_CASES = [
  {
    kind: "By meaning",
    query: "parental leave",
    found: "…time off after a birth or adoption…",
    from: "Employee handbook · page 14",
    text: "Finds the passage even when it uses different words.",
  },
  {
    kind: "By keyword",
    query: "Form W-4",
    found: "…complete Form W-4 before your first payday…",
    from: "Onboarding guide · page 3",
    text: "Finds exact names, codes and figures that meaning alone can miss.",
  },
] as const;
