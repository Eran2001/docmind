export interface HeroQuestion {
  prompt: string;
  /** Where the passage came from. Missing when the documents don't hold the answer. */
  source?: string;
  /** The answer, in pieces. A cited piece ends with the citation chip. */
  segments: { text: string; cited: boolean }[];
  /** The passage on the page, with the part that supports the answer marked. */
  passage?: { before: string; mark: string; after: string };
}

export const HERO_QUESTIONS: HeroQuestion[] = [
  {
    prompt: "How many PTO days do new hires get?",
    source: "Employee handbook · Page 12",
    segments: [
      { text: "New hires get 25 days of paid time off a year, added to their balance month by month.", cited: true },
      { text: "Unused days carry over up to 5 days into the next year.", cited: true },
    ],
    passage: { before: "Time off.", mark: "Every new hire receives 25 days of paid time off per year, accrued monthly", after: ", and may carry over to 5 unused days." },
  },
  {
    prompt: "Can contractors enroll in the health plan?",
    source: "Benefits guide",
    segments: [{ text: "No. The health plan is open to employees only, so contractors can't enroll.", cited: true }],
    passage: { before: "Enrollment.", mark: "The health plan is open to employees only", after: "." },
  },
  {
    prompt: "What is the notice period for contractors?",
    segments: [{ text: "I couldn't find that in your documents.", cited: false }],
  },
];
