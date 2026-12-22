import type { DocumentDto, DocumentStatus } from "@/types";

export const STATUS_LABELS: Record<DocumentStatus, string> = {
  ready: "Ready",
  processing: "Processing",
  queued: "Queued",
  failed: "Failed",
};

export const STATUS_TONES: Record<DocumentStatus, string> = {
  ready: "tone-ok",
  processing: "tone-warn",
  queued: "tone-mute",
  failed: "tone-bad",
};

/** What the table shows while the real documents load. */
export const PLACEHOLDER_DOCUMENTS: DocumentDto[] = Array.from({ length: 3 }, (_, index) => ({
  resourceId: `placeholder-${index}`,
  collectionId: "",
  sourceType: "file",
  title: "Loading the document title",
  originalFilename: "document.pdf",
  sourceUrl: null,
  mimeType: null,
  sizeBytes: null,
  pageCount: 12,
  status: "ready",
  errorMessage: null,
  chunkCount: 48,
  createdAt: "2026-01-01T00:00:00Z",
  updatedAt: "2026-01-01T00:00:00Z",
}));
