import { useState } from "react";
import { Button } from "@cloudflare/kumo";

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

export const MessageActions = ({ message, conversationId, stoppedTokens }: MessageActionsProps) => {
  const [copied, setCopied] = useState(false);
  const feedback = useSendFeedback(conversationId);
  const isUp = message.feedback?.rating === 1;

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
    <div className="row -ml-1.5 gap-0.5">
      <Button
        variant="ghost"
        size="sm"
        shape="square"
        aria-label="Good answer"
        aria-pressed={isUp}
        disabled={feedback.isPending}
        icon={<Icon.ThumbsUp size={15} />}
        onClick={() => !isUp && feedback.mutate({ messageId: message.id, rating: 1 })}
      />
      <FeedbackPopover message={message} conversationId={conversationId} />
      <Button
        variant="ghost"
        size="sm"
        shape="square"
        aria-label="Copy answer"
        icon={copied ? <Icon.Check size={15} /> : <Icon.Copy size={15} />}
        onClick={handleCopy}
      />
      <span className="t-small t-code ml-auto pl-3 whitespace-nowrap">{formatMeta(message, stoppedTokens)}</span>
    </div>
  );
};
