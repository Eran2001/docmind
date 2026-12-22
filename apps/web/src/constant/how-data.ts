import type { Step } from "@/types/content";

export const HOW_STEPS: Step[] = [
  {
    number: "01",
    title: "Add your documents",
    text: "Drop in PDFs, Word files, text or Markdown, or paste a web address. Each file is read in the background and marked Ready when it can be asked about.",
  },
  {
    number: "02",
    title: "Ask in plain language",
    text: "Ask the way you would ask a colleague, then follow up. DocMind searches by keyword and by meaning, and keeps the conversation in mind.",
  },
  {
    number: "03",
    title: "Get a cited answer",
    text: "The answer is written only from the passages it found, and every claim carries a numbered citation. It streams in as it is written.",
  },
  {
    number: "04",
    title: "Check the source",
    text: "Open a citation to read the exact passage, highlighted in place. If your documents don't hold the answer, you read exactly that.",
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
