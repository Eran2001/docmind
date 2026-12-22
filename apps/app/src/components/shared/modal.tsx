import type { ReactNode } from "react";
import { Dialog } from "@cloudflare/kumo";

import type { Overlay } from "@/hooks/use-overlay";

interface ModalProps {
  /** From `useOverlay`, so it can open and close smoothly. */
  overlay: Overlay;
  /** Wider, for forms with two columns. */
  wide?: boolean;
  children: ReactNode;
}

/** A box in the middle of the screen. Every form and quick view opens in one. */
export const Modal = ({ overlay, wide = false, children }: ModalProps) => (
  <Dialog.Root open={overlay.open} onOpenChange={overlay.handleOpenChange} onOpenChangeComplete={overlay.handleOpenChangeComplete}>
    <Dialog className="modal flex flex-col p-0" size={wide ? "xl" : "lg"}>
      {children}
    </Dialog>
  </Dialog.Root>
);
