import { useState } from "react";
import { Popover } from "@cloudflare/kumo";
import { Button } from "@/components/ui/button";
import { InputArea } from "@/components/ui/field";

import type { Message } from "@/types";

import * as Icon from "@/components/icons";
import { Notification } from "@/components/ui/custom-toast";

import { FEEDBACK_REASONS } from "@/config/constants";
import { getErrorMessage } from "@/lib/api/errors";
import { useSendFeedback } from "@/queries/chat-queries";

interface FeedbackPopoverProps {
  message: Message;
  conversationId: string;
}

/** The thumbs-down: asks what went wrong, so a bad answer can become an eval question. */
export const FeedbackPopover = ({ message, conversationId }: FeedbackPopoverProps) => {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState<string | null>(null);
  const [text, setText] = useState("");
  const feedback = useSendFeedback(conversationId);
  const isDown = message.feedback?.rating === -1;
  const isDisabled = (!reason && !text.trim()) || feedback.isPending;

  const handleSend = () =>
    feedback.mutate(
      { messageId: message.id, rating: -1, comment: [reason, text.trim()].filter(Boolean).join(": ") || undefined },
      {
        onSuccess: () => {
          setOpen(false);
          setReason(null);
          setText("");
          Notification.success("Thanks, this answer was flagged for review.");
        },
        onError: (error) => Notification.error(getErrorMessage(error)),
      },
    );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <Popover.Trigger
        render={
          <button type="button" className="icon-btn" aria-label="Not helpful" aria-pressed={isDown}>
            <Icon.ThumbsDown size={19} />
          </button>
        }
      />
      <Popover.Content className="w-80 p-4">
        <div className="grid gap-3">
          <div>
            <h3 className="t-card">What went wrong?</h3>
            <p className="t-small">Your feedback is reviewed to improve answers.</p>
          </div>
          <div className="row">
            {FEEDBACK_REASONS.map((item) => (
              <button key={item} type="button" className="reason-chip" aria-pressed={reason === item} onClick={() => setReason(reason === item ? null : item)}>
                {item}
              </button>
            ))}
          </div>
          <InputArea
            aria-label="Comment"
            className="w-full"
            rows={3}
            placeholder="Add a comment (optional)"
            maxLength={1000}
            value={text}
            onChange={(event) => setText(event.target.value)}
          />
          <div className="row justify-end">
            <Button variant="secondary" size="sm" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" disabled={isDisabled} loading={feedback.isPending} onClick={handleSend}>
              Send feedback
            </Button>
          </div>
        </div>
      </Popover.Content>
    </Popover>
  );
};
