import type { FormEvent, ReactNode } from "react";
import { Button } from "@/components/ui/button";

import { Modal } from "@/components/shared/modal";
import { OverlayHeading } from "@/components/shared/overlay-heading";

import type { Overlay } from "@/hooks/use-overlay";

interface FormDialogProps {
  /** From `useOverlay`, so it can open and close smoothly. */
  overlay: Overlay;
  title: string;
  description: string;
  submitLabel: string;
  isSaving?: boolean;
  wide?: boolean;
  /** The button removes or undoes something. */
  danger?: boolean;
  /** Nothing is left to cancel, so only the submit button shows. */
  isDone?: boolean;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  children: ReactNode;
}

/** A form in a modal. The title and the buttons stay put while the fields scroll. */
export const FormDialog = ({ overlay, title, description, submitLabel, isSaving, wide, danger, isDone, onSubmit, children }: FormDialogProps) => (
  <Modal overlay={overlay} wide={wide}>
    <OverlayHeading title={title} description={description} />
    <form onSubmit={onSubmit} noValidate className="flex min-h-0 flex-1 flex-col">
      <div className="overlay-body">{children}</div>
      <div className="overlay-foot">
        {!isDone && (
          <Button type="button" variant="secondary" onClick={() => overlay.close()}>
            Cancel
          </Button>
        )}
        <Button type="submit" variant={danger ? "destructive" : "primary"} loading={isSaving}>
          {submitLabel}
        </Button>
      </div>
    </form>
  </Modal>
);
