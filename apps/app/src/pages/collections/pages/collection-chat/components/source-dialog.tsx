import type { Citation } from "@/types";

import { Modal } from "@/components/shared/modal";

import { useOverlay } from "@/hooks/use-overlay";

import { CitationPanel } from "./citation-panel";

interface SourceDialogProps {
  collectionId: string;
  citation: Citation | null;
  citations: Citation[];
  onSelect: (marker: number) => void;
  onClosed: () => void;
}

/** On a narrow screen the source opens in a box over the chat, instead of beside it. Mount it only while open. */
export const SourceDialog = ({ collectionId, citation, citations, onSelect, onClosed }: SourceDialogProps) => {
  const overlay = useOverlay(onClosed);

  return (
    <Modal overlay={overlay}>
      <CitationPanel collectionId={collectionId} citation={citation} citations={citations} onSelect={onSelect} onClose={() => overlay.close()} />
    </Modal>
  );
};
