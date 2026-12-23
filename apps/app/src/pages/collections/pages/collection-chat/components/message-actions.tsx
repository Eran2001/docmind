import { useState } from "react";

import type { Message } from "@/types";

import * as Icon from "@/components/icons";
import { Notification } from "@/components/ui/custom-toast";

import { useSendFeedback } from "@/queries/chat-queries";
import { plainAnswer } from "@/utils/citations";

import { FeedbackPopover } from "./feedback-popover";

const COPIED_MS = 1500;

const formatMeta = (message: Message, stoppedTokens?: number): string => {
  if (stoppedTokens !== undefined) return `stopped · ${stoppedTokens.toLocaleString()} tokens`;
  if (!message.usage) return "";
  const tokens = message.usage.inputTokens + message.usage.outputTokens;
  const parts = [`${tokens.toLocaleString()} tokens`, `$${message.usage.costUsd.toFixed(4)}`];
  if (message.latencyMs != null) parts.push(`${(message.latencyMs / 1000).toFixed(1)}s`);
  return parts.join(" · ");
};

interface MessageActionsProps {
  message: Message;
  conversationId: string;
  stoppedTokens?: number;
}

/** Under each answer: whether it came from your documents, then thumbs, copy, and what it cost. */
export const MessageActions = ({ message, conversationId, stoppedTokens }: MessageActionsProps) => {
  const [copied, setCopied] = useState(false);
  const feedback = useSendFeedback(conversationId);
  const isUp = message.feedback?.rating === 1;
  const count = message.citations.length;
  const hasSources = count > 0;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(plainAnswer(message.content, message.citations));
      setCopied(true);
      window.setTimeout(() => setCopied(false), COPIED_MS);
    } catch {
      Notification.error("Couldn't copy. Your browser blocked clipboard access.");
    }
  };

  return (
    <div className="answer-foot">
      <span className={hasSources ? "status status-ok" : "status"}>
        <span className={hasSources ? "meter meter-3" : "meter"} aria-hidden>
          <i />
          <i />
          <i />
        </span>
        {hasSources ? `Cited from ${count} ${count === 1 ? "passage" : "passages"}` : "Not in your documents"}
      </span>
      <span className="answer-meta">{formatMeta(message, stoppedTokens)}</span>
      <span className="answer-tools">
        <button type="button" className="icon-btn" aria-label="Helpful" aria-pressed={isUp} disabled={feedback.isPending} onClick={() => !isUp && feedback.mutate({ messageId: message.id, rating: 1 })}>
          <Icon.ThumbsUp size={19} />
        </button>
        <FeedbackPopover message={message} conversationId={conversationId} />
        <button type="button" className="icon-btn" aria-label="Copy answer" onClick={handleCopy}>
          {copied ? <Icon.Check size={19} /> : <Icon.Copy size={19} />}
        </button>
      </span>
    </div>
  );
};
