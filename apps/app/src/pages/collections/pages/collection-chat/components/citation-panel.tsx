import { Link } from "@tanstack/react-router";

import type { Citation } from "@/types";

import * as Icon from "@/components/icons";

import { routes } from "@/config/routes";
import { useChunk } from "@/queries/documents-queries";
import { pageLabel } from "@/utils/documents";

interface CitationPanelProps {
  collectionId: string;
  citation: Citation | null;
  citations: Citation[];
  isOpen: boolean;
  onSelect: (marker: number) => void;
  onClose: () => void;
}

/** One document page, in white, with the sentence the answer rests on highlighted. */
const Page = ({ collectionId, citation }: { collectionId: string; citation: Citation }) => {
  const chunk = useChunk(citation.documentId, citation.chunkId);
  const label = citation.pageNumber ? `${citation.documentTitle} · Page ${citation.pageNumber}` : citation.documentTitle;

  return (
    <div className="paper pg">
      <p className="pg-file">{label}</p>
      {chunk.data?.heading && <p className="pg-heading">{chunk.data.heading}</p>}
      <p>
        {chunk.isPending ? (
          <span className="hl">{citation.snippet}</span>
        ) : chunk.data ? (
          <>
            {chunk.data.contextBefore}
            <span className="hl hl-sweep" data-thread="to">
              {chunk.data.content}
            </span>
            {chunk.data.contextAfter}
          </>
        ) : (
          <span className="hl hl-sweep" data-thread="to">
            {citation.snippet}
          </span>
        )}
      </p>
      <div className="pg-lines" aria-hidden>
        {[38, 96, 100, 91, 97, 58, 98, 89, 94, 34].map((width, index) => (
          <i key={index} className="paper-bar" style={{ width: `${width}%` }} />
        ))}
      </div>
      <Link to={routes.collection(collectionId)} className="pg-open">
        Open document
        <Icon.ArrowUpRight size={16} />
      </Link>
    </div>
  );
};

/** The source beside the conversation. On a narrow screen it slides over it. */
export const CitationPanel = ({ collectionId, citation, citations, isOpen, onSelect, onClose }: CitationPanelProps) => (
  <aside className={isOpen ? "pane open" : "pane"} aria-label="Source">
    <div className="bar1 pane-bar">
      <h2>{citation ? `Source ${citation.marker}` : "Source"}</h2>
      <button type="button" className="icon-btn pane-close" aria-label="Hide source" onClick={onClose}>
        <Icon.PanelRight size={20} />
      </button>
    </div>
    <div className="pane-scroll" data-lenis-prevent>
      {citation ? (
        <>
          <Page key={citation.chunkId} collectionId={collectionId} citation={citation} />
          {citations.length > 1 && (
            <div className="pane-sources">
              <p className="t-small">All sources in this answer</p>
              {citations.map((item) => (
                <button key={item.marker} type="button" className="source-row" data-active={item.marker === citation.marker || undefined} onClick={() => onSelect(item.marker)}>
                  <span className="chip">{item.marker}</span>
                  <span className="source-title">{item.documentTitle}</span>
                  <span className="t-small">{pageLabel(item)}</span>
                </button>
              ))}
            </div>
          )}
        </>
      ) : (
        <div className="pane-none">
          <div className="pane-none-page" aria-hidden>
            {[50, 100, 80, 100, 60].map((width, index) => (
              <i key={index} className="paper-bar" style={{ width: `${width}%` }} />
            ))}
          </div>
          <p className="t-sub">When the passages don't contain the answer, DocMind says so instead of guessing. Open a number in an answer to read its source here.</p>
        </div>
      )}
    </div>
  </aside>
);
