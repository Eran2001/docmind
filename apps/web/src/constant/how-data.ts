export const HOW_STEPS = [
  {
    title: "Add your documents",
    body: "Drop in PDFs, Word files, text or Markdown, or paste a web address. Each file is read in the background and marked Ready when it can be asked about.",
  },
  {
    title: "Ask in plain language",
    body: "The question is rewritten so it stands alone, using the conversation so far. “And for contractors?” becomes a full question.",
  },
  { title: "Get a cited answer", body: "It finds the relevant passages, writes a short answer, and cites each one." },
  { title: "Check the source", body: "Click a citation and the source opens at that line." },
] as const;

export const HOW_FILES = ["northwind-handbook.md", "northwind-product-faq.md", "northwind-benefits-guide.md"] as const;
