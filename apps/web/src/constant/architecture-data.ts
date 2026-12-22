import type { ArchEdge, ArchLayout, ArchNode, FlowPath } from "@/types/content";

export const ARCH_LEAD =
  "The browser only talks to the API. The API stores documents and queues the work. The AI service reads them, turns them into searchable vectors and writes each answer from the passages it is given.";

/** Spoken description of the drawing, for people who can't see it. */
export const ARCH_LABEL =
  "Architecture: the web app connects to the API. The API uses Postgres with pgvector and a Redis job queue, and calls the AI service, which calls a language model and an embedding model.";

/** Each layout has its own drawing space: a wide one for desktop and a tall one for phones. */
export const ARCH_LAYOUTS: Record<"wide" | "narrow", ArchLayout> = {
  wide: { width: 1070, height: 320, nodeWidth: 200, nodeHeight: 76 },
  narrow: { width: 360, height: 452, nodeWidth: 165, nodeHeight: 72 },
};

export const ARCH_NODES: ArchNode[] = [
  { id: "web", name: "Web app", note: "React · browser", wide: { x: 0, y: 102 }, narrow: { x: 195, y: 0 } },
  { id: "api", name: "API", note: "NestJS", isHub: true, wide: { x: 290, y: 102 }, narrow: { x: 195, y: 110 } },
  { id: "ai", name: "AI service", note: "Python · FastAPI", wide: { x: 580, y: 102 }, narrow: { x: 195, y: 240 } },
  { id: "llm", name: "Language model", note: "writes answers", wide: { x: 870, y: 0 }, narrow: { x: 0, y: 380 } },
  { id: "embed", name: "Embedding model", note: "vectors", wide: { x: 870, y: 204 }, narrow: { x: 195, y: 380 } },
  { id: "db", name: "Postgres", note: "+ pgvector", wide: { x: 150, y: 244 }, narrow: { x: 0, y: 70 } },
  { id: "queue", name: "Redis", note: "job queue", wide: { x: 430, y: 244 }, narrow: { x: 0, y: 170 } },
];

export const ARCH_EDGES: ArchEdge[] = [
  { from: "web", to: "api", wide: "h", narrow: "v" },
  { from: "api", to: "ai", wide: "h", narrow: "v" },
  { from: "ai", to: "llm", wide: "h", narrow: "v" },
  { from: "ai", to: "embed", wide: "h", narrow: "v" },
  { from: "api", to: "db", wide: "v", narrow: "h" },
  { from: "api", to: "queue", wide: "v", narrow: "h" },
];

export const FLOW_PATHS: FlowPath[] = [
  {
    id: "upload",
    label: "Upload",
    text: "What happens to a file once you add it.",
    steps: ["File or URL", "Parse", "Clean", "Split ~500 tokens", "Embed each chunk", "Store chunks + vectors"],
  },
  {
    id: "ask",
    label: "Ask",
    text: "What happens to a question once you send it.",
    steps: ["Question", "Rewrite follow-up", "Embed", "Vector + keyword", "RRF merge", "Top 8", "Answer from passages", "Link citations", "Stream"],
    marked: "Link citations",
  },
];
