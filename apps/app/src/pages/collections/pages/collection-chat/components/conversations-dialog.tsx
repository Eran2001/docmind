import { Button } from "@/components/ui/button";

import { Modal } from "@/components/shared/modal";
import { OverlayHeading } from "@/components/shared/overlay-heading";

import { useOverlay } from "@/hooks/use-overlay";

import { ConversationList } from "./conversation-list";

type ListProps = Parameters<typeof ConversationList>[0];

/** On a narrow screen the conversations open in a box over the chat. Mount it only while open. */
export const ConversationsDialog = ({ onClosed, ...list }: ListProps & { onClosed: () => void }) => {
  const overlay = useOverlay(onClosed);

  return (
    <Modal overlay={overlay}>
      <OverlayHeading title="Conversations" description="Earlier chats in this collection." />
      <div className="overlay-body p-0">
        <ConversationList {...list} />
      </div>
      <div className="overlay-foot">
        <Button variant="secondary" onClick={() => overlay.close()}>
          Close
        </Button>
      </div>
    </Modal>
  );
};
