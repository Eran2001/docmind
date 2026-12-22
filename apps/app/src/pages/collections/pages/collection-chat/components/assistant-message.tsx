import type { Message } from "@/types";

import * as Icon from "@/components/icons";

import type { StreamPhase } from "@/stores/chat-store";
import { usedMarkers } from "@/utils/citations";
import { pageLabel } from "@/utils/documents";

import { MarkdownContent } from "./markdown-content";
import { MessageActions } from "./message-actions";

interface AssistantMessageProps {
  message: Message;
  conversationId: string;
  activeMarker: number | null;
  stoppedTokens?: number;
  /** Set while the answer is still being written. */
  live?: { phase: StreamPhase };
  onCite: (messageId: string, marker: number) => void;
}

export const AssistantMessage = ({ message, conversationId, activeMarker, stoppedTokens, live, onCite }: AssistantMessageProps) => {
  const isStreaming = !!live;
  const isSearching = live?.phase === "searching";
  const isWriting = live?.phase === "generating" && !message.content;
  const wasStopped = stoppedTokens !== undefined;
  const sources = isStreaming ? [] : usedMarkers(message.content, message.citations);

  return (
    <article className="message-assistant">
      {(isSearching || isWriting) && (
        <div role="status" className="row t-sub">
          <Icon.LoaderCircle size={15} className="animate-spin" aria-hidden />
          {isSearching ? "Searching your documents…" : "Writing the answer…"}
        </div>
      )}

      {!isStreaming && message.retrieval && (
        <div className="row t-small">
          <Icon.Search size={12} aria-hidden />
          Searched {message.retrieval.documents} {message.retrieval.documents === 1 ? "document" : "documents"} · {message.retrieval.passages} passages
        </div>
      )}

      {!isSearching && !isWriting && (
        <MarkdownContent
          content={message.content}
          citations={message.citations}
          streaming={isStreaming}
          activeMarker={activeMarker}
          onCite={(marker) => onCite(message.id, marker)}
        />
      )}

      {wasStopped && !isStreaming && (
        <div className="row t-note">
          <Icon.Square size={13} aria-hidden />
          Response stopped
        </div>
      )}

      {sources.length > 0 && (
        <div className="row">
          {sources.map((citation) => (
            <button
              key={citation.marker}
              type="button"
              className="source-chip"
              data-active={activeMarker === citation.marker || undefined}
              onClick={() => onCite(message.id, citation.marker)}
            >
              <span className="source-chip-marker">{citation.marker}</span>
              <span className="source-chip-title">{citation.documentTitle}</span>
              <span className="t-small whitespace-nowrap">{pageLabel(citation)}</span>
            </button>
          ))}
        </div>
      )}

      {!isStreaming && <MessageActions message={message} conversationId={conversationId} stoppedTokens={stoppedTokens} />}
    </article>
  );
};
