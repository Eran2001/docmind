export type NodeKey = "web" | "api" | "ai" | "pg" | "rd" | "lm" | "em";
export type BuildPath = "up" | "ask";

export interface DiagramNode {
  key: NodeKey;
  name: string;
  detail: string;
  left: number;
  top: number;
  width: number;
}

export interface DiagramEdge {
  /** The node whose path lights it up. */
  key: NodeKey;
  d: string;
  hasArrow: boolean;
  label?: string;
}

/** The diagram is drawn on a 1152 by 336 board. */
export const DIAGRAM_SIZE = { width: 1152, height: 336 } as const;

export const DIAGRAM_NODES: DiagramNode[] = [
  { key: "web", name: "Web app", detail: "React · browser", left: 0, top: 60, width: 200 },
  { key: "api", name: "API", detail: "NestJS", left: 296, top: 60, width: 200 },
  { key: "ai", name: "AI service", detail: "Python · FastAPI", left: 592, top: 60, width: 200 },
  { key: "pg", name: "Postgres", detail: "+ pgvector", left: 195, top: 248, width: 190 },
  { key: "rd", name: "Redis", detail: "job queue", left: 407, top: 248, width: 190 },
  { key: "lm", name: "Language model", detail: "writes answers", left: 912, top: 0, width: 240 },
  { key: "em", name: "Embedding model", detail: "vectors", left: 912, top: 120, width: 240 },
];

export const DIAGRAM_EDGES: DiagramEdge[] = [
  { key: "web", d: "M200 102 L291 102", hasArrow: true, label: "From Web app to API" },
  { key: "ai", d: "M496 102 L587 102", hasArrow: true, label: "From API to AI service" },
  { key: "api", d: "M396 144 L396 198", hasArrow: false },
  { key: "pg", d: "M290 198 L396 198", hasArrow: false },
  { key: "rd", d: "M396 198 L502 198", hasArrow: false },
  { key: "pg", d: "M290 198 L290 243", hasArrow: true, label: "From API to Postgres" },
  { key: "rd", d: "M502 198 L502 243", hasArrow: true, label: "From API to Redis" },
  { key: "ai", d: "M792 102 L852 102", hasArrow: false },
  { key: "lm", d: "M852 42 L852 102", hasArrow: false },
  { key: "em", d: "M852 102 L852 162", hasArrow: false },
  { key: "lm", d: "M852 42 L907 42", hasArrow: true, label: "From AI service to Language model" },
  { key: "em", d: "M852 162 L907 162", hasArrow: true, label: "From AI service to Embedding model" },
];

/** Which parts each path goes through. */
export const PATH_NODES: Record<BuildPath, NodeKey[]> = {
  up: ["web", "api", "rd", "ai", "em", "pg"],
  ask: ["web", "api", "pg", "ai", "em", "lm"],
};

export const BUILD_PATHS: { key: BuildPath; title: string; summary: string; steps: { label: string; isCitation?: boolean }[] }[] = [
  {
    key: "up",
    title: "Upload",
    summary: "What happens to a file once you add it.",
    steps: [
      { label: "File or URL" },
      { label: "Parse" },
      { label: "Clean" },
      { label: "Split ~500 tokens" },
      { label: "Embed each chunk" },
      { label: "Store chunks + vectors" },
    ],
  },
  {
    key: "ask",
    title: "Ask",
    summary: "What happens to a question once you send it.",
    steps: [
      { label: "Question" },
      { label: "Rewrite follow-up" },
      { label: "Embed" },
      { label: "Vector + keyword" },
      { label: "RRF merge" },
      { label: "Top 8" },
      { label: "Answer from passages" },
      { label: "Link citations", isCitation: true },
      { label: "Stream" },
    ],
  },
];

export const BUILD_FACTS = [
  { title: "Files it reads", body: "PDF, Word (DOCX and DOC), plain text, Markdown, and web pages by address." },
  { title: "Limits", body: "Up to 20 MB per file and 50 documents per collection. Files are processed in the background." },
  { title: "Private by default", body: "Collections belong to the account that made them. Nobody else can open them." },
  { title: "Honest about gaps", body: "Scanned PDFs without text aren't read yet (there is no OCR), and collections can't be shared with a team yet." },
] as const;
