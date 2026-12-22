export const HERO = {
  eyebrow: "Chat with your own documents",
  lead: "Upload handbooks, contracts and papers, then ask in plain language. DocMind answers only from your files and cites the page and passage behind every claim. If the answer isn't there, it says so.",
  note: "For handbooks, contracts, product manuals and research papers",
} as const;

/** The conversation drawn in the product window. */
export const WINDOW = {
  collection: "Northwind Demo",
  files: ["northwind-handbook.md", "northwind-product-faq.md", "northwind-benefits-guide.md"],
  question: "How many PTO days do new hires get?",
  answerBefore: "New hires get 25 days of paid time off a year, added to their balance month by month.",
  answerAfter: "Unused days carry over up to 5 days into the next year.",
  sourceName: "Employee handbook",
  sourcePage: "Page 12",
  passageBefore: "Time off. ",
  passageMark: "Every new hire receives 25 days of paid time off per year, accrued monthly",
  passageAfter: ", and may carry over up to 5 unused days.",
} as const;
