/** The conversation the "how it works" window plays, taken from the sample Northwind handbook. */
export const DEMO = {
  collection: "Northwind Demo",
  files: ["northwind-handbook.md", "northwind-benefits-guide.md", "northwind-product-faq.md"],
  question: "When are expense reports due?",
  searching: "Searching 3 documents · keyword + meaning",
  answer: "Submit expense claims within 30 days of the purchase.",
  answerMore: " Receipts are required for any single expense above $25.",
  sourceName: "northwind-handbook.md",
  sourceWhere: "Employee handbook · Expenses",
  passageBefore: "Time off, remote work… ",
  passageMark: "Submit expense claims within 30 days of the purchase.",
  passageAfter: " Receipts are required for any single expense above $25.",
  input: "Ask anything about Northwind Demo…",
  label: "DocMind answering a question about expenses: the question is typed, the answer streams in with a citation, and the source passage opens highlighted.",
} as const;
