import type { Detail, StackNode } from "@/types/content";

export const STACK: StackNode[] = [
  { name: "App", role: "What you use", tech: "React, Vite, Cloudflare Kumo" },
  { name: "API", role: "Accounts, data, jobs", tech: "NestJS, Postgres with pgvector, Redis" },
  { name: "AI service", role: "Reads and answers", tech: "Python, FastAPI" },
  { name: "Models", role: "Embeddings and answers", tech: "Your choice: local or hosted" },
];

export const STACK_NOTE = "The browser only talks to the API. The AI service is internal and stateless, and holds no data.";

export const DETAILS: Detail[] = [
  { title: "Files it reads", text: "PDF, Word (DOCX and DOC), plain text, Markdown, and web pages by address." },
  { title: "Limits", text: "Up to 20 MB per file and 50 documents per collection. Files are processed in the background." },
  { title: "Private by default", text: "Collections belong to the account that made them. Nobody else can open them." },
  { title: "Honest about gaps", text: "Scanned PDFs without text aren't read yet (there is no OCR), and collections can't be shared with a team yet." },
];
