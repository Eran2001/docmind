import { Link } from "@tanstack/react-router";

import type { Citation } from "@/types";

import * as Icon from "@/components/icons";
import { DocIcon } from "@/components/shared/doc-icon";

import { routes } from "@/config/routes";
import { useChunk } from "@/queries/documents-queries";
import { docTypeFromTitle, pageLabel } from "@/utils/documents";

interface CitationPanelProps {
  collectionId: string;
  citation: Citation | null;
  citations: Citation[];
  onSelect: (marker: number) => void;
  onClose: () => void;
}

/** The passage a citation came from, with the sentence it supports highlighted. */
export const CitationPanel = ({ collectionId, citation, citations, onSelect, onClose }: CitationPanelProps) => {
  const chunk = useChunk(citation?.documentId, citation?.chunkId);
  const type = citation ? docTypeFromTitle(citation.documentTitle, citation.pageNumber == null) : "PDF";

  return (
    <div className="citation-panel">
      <div className="panel-head justify-between">
        <h2 className="t-card row">
          Source
          {citation && <span className="badge tone-mark">{citation.marker}</span>}
        </h2>
        <button type="button" className="person-button t-sub" aria-label="Close sources" onClick={onClose}>
          <Icon.X size={16} />
        </button>
      </div>

      {!citation ? (
        <div className="state">
          <span className="state-icon">
            <Icon.Quote size={16} />
          </span>
          <p className="state-text">Select a citation in an answer to read the source passage here.</p>
        </div>
      ) : (
        <div className="citation-body" data-lenis-prevent>
          <div className="who">
            <span className="kpi-icon">
              <DocIcon type={type} size={16} />
            </span>
            <span className="min-w-0">
              <span className="who-name wrap-break-word">{citation.documentTitle}</span>
              <span className="who-meta">
                {citation.pageNumber ? `Page ${citation.pageNumber}` : "Web page"}
                {chunk.data?.heading ? ` · ${chunk.data.heading}` : ""}
              </span>
            </span>
          </div>

          <div className="passage">
            {chunk.isPending ? (
              <span data-value>Loading the passage from the document</span>
            ) : chunk.data ? (
              <>
                {chunk.data.contextBefore}
                <mark>{chunk.data.content}</mark>
                {chunk.data.contextAfter}
              </>
            ) : (
              <mark>{citation.snippet}</mark>
            )}
          </div>

          <div className="row justify-between">
            <span className="t-small t-code">
              {citation.score !== undefined && `relevance ${citation.score.toFixed(2)}`}
              {citation.score !== undefined && chunk.data && " · "}
              {chunk.data && `chunk ${chunk.data.chunkIndex + 1} / ${chunk.data.chunkCount}`}
            </span>
            <Link to={routes.collection(collectionId)} className="t-link t-note row gap-1">
              Open document
              <Icon.ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="grid gap-1 border-t pt-4" style={{ borderColor: "var(--dm-hair)" }}>
            <div className="t-small pb-1">All sources in this answer</div>
            {citations.map((item) => (
              <button
                key={item.marker}
                type="button"
                className="source-row"
                data-active={item.marker === citation.marker || undefined}
                onClick={() => onSelect(item.marker)}
              >
                <span className="badge tone-mark">{item.marker}</span>
                <span className="min-w-0 flex-1 truncate">{item.documentTitle}</span>
                <span className="t-small whitespace-nowrap">{pageLabel(item)}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
