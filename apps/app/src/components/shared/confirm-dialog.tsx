import { Dialog } from "@cloudflare/kumo";
import { Button } from "@/components/ui/button";

import { useOverlay } from "@/hooks/use-overlay";
import { usePendingAction } from "@/hooks/use-pending-action";

interface ConfirmDialogProps {
  title: string;
  description: string;
  confirmLabel: string;
  onConfirm: () => void | Promise<void>;
  onClose: () => void;
}

/** Asks before something that cannot be undone. Mount it only while asking. */
export const ConfirmDialog = ({ title, description, confirmLabel, onConfirm, onClose }: ConfirmDialogProps) => {
  const overlay = useOverlay(onClose);
  const saving = usePendingAction();
  const handleConfirm = () =>
    saving.run(async () => {
      await onConfirm();
      overlay.close();
    });

  return (
    <Dialog.Root role="alertdialog" open={overlay.open} onOpenChange={overlay.handleOpenChange} onOpenChangeComplete={overlay.handleOpenChangeComplete}>
      <Dialog className="overflow-hidden p-0">
        <div className="panel-pad grid gap-1">
          <Dialog.Title className="t-section">{title}</Dialog.Title>
          <Dialog.Description className="t-sub">{description}</Dialog.Description>
        </div>
        <div className="overlay-foot">
          <Button variant="secondary" onClick={() => overlay.close()}>
            Cancel
          </Button>
          <Button variant="primary" loading={saving.isPending} onClick={handleConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </Dialog>
    </Dialog.Root>
  );
};
