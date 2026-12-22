import type { FaqItem } from "@/types/content";

export const FAQ: FaqItem[] = [
  {
    question: "Will it make things up?",
    answer:
      "It is built not to. Answers are written only from the passages found in your documents, and every claim carries a citation you can open. If those passages don't contain the answer, DocMind says “I couldn't find that in your documents.” A smaller model can still misread a passage, which is why the source is one click away.",
  },
  {
    question: "What can I upload?",
    answer:
      "PDF, Word (DOCX and DOC), plain text, Markdown, and web pages by address. Each file can be up to 20 MB and a collection holds up to 50 documents. Scanned PDFs aren't supported yet, because there's no OCR.",
  },
  {
    question: "Who can see my documents?",
    answer: "Only you. Collections are private to the account that created them. Team sharing isn't available yet.",
  },
  {
    question: "How do I know the answers are getting better?",
    answer:
      "Write test questions with known answers and run them after each change. Each run scores correctness, faithfulness and whether the right document was retrieved, and shows the judge's reasoning. You can also rate any answer with a thumbs up or down.",
  },
  {
    question: "Can I try it without signing up?",
    answer:
      "Yes. The demo gives you a private sandbox with sample documents: five questions and one upload. Changing the account and creating or deleting collections are switched off there.",
  },
];
