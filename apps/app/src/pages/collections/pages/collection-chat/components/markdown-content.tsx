import ReactMarkdown, { type Components } from "react-markdown";

import type { Citation } from "@/types";

import { parseCiteHref, prepareMarkdown } from "@/utils/citations";

import { CitationChip } from "./citation-chip";

interface MarkdownContentProps {
  content: string;
  citations: Citation[];
  streaming?: boolean;
  activeMarker?: number | null;
  onCite?: (marker: number) => void;
}

/** An answer's text. Its `[n]` markers become chips that open the source. */
export const MarkdownContent = ({ content, citations, streaming, activeMarker, onCite }: MarkdownContentProps) => {
  const source = prepareMarkdown(content, streaming ? null : citations);

  const components: Components = {
    h1: ({ children }) => <h3>{children}</h3>,
    h2: ({ children }) => <h3>{children}</h3>,
    h3: ({ children }) => <h4>{children}</h4>,
    a: ({ href, children }) => {
      const marker = parseCiteHref(href);
      if (marker !== null) return <CitationChip marker={marker} active={activeMarker === marker} disabled={streaming} onClick={() => onCite?.(marker)} />;
      return (
        <a href={href} target="_blank" rel="noreferrer noopener" className="t-link">
          {children}
        </a>
      );
    },
  };

  return (
    <div className={streaming ? (source ? "answer answer-streaming" : "answer answer-streaming-empty") : "answer"}>
      <ReactMarkdown components={components}>{source}</ReactMarkdown>
    </div>
  );
};
