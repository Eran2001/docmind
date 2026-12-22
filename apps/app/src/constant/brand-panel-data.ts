export const BRAND_QUOTE = {
  before: "Ask your documents.",
  mark: "Check every answer.",
};

export const BRAND_EXAMPLE = {
  question: "How many PTO days do new hires get?",
  answerBefore: "New hires get 20 days of paid time off a year, added to their balance month by month.",
  marker: "1",
  source: "Employee handbook · page 12",
};

export const BRAND_POINTS = [
  { icon: "BookOpenText", text: "Answers come only from your own files" },
  { icon: "Quote", text: "Every claim points to the page it came from" },
  { icon: "ShieldCheck", text: "If it isn't in your documents, it says so" },
] as const;
