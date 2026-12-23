import type { Message } from "@/types";

import * as Icon from "@/components/icons";

import type { StreamPhase } from "@/stores/chat-store";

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

  return (
    <article className="message-assistant">
      {(isSearching || isWriting) && (
        <div role="status" className="status">
          <Icon.LoaderCircle size={16} className="animate-spin" aria-hidden />
          {isSearching ? "Searching your documents…" : "Writing the answer…"}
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

      {wasStopped && !isStreaming && <p className="status">Response stopped</p>}

      {!isStreaming && <MessageActions message={message} conversationId={conversationId} stoppedTokens={stoppedTokens} />}
    </article>
  );
};
