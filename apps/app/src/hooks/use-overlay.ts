import { useEffect, useRef, useState } from "react";

/**
 * Lets a panel or dialog slide in when it appears, and slide out before it is removed.
 * `onClosed` runs once it has gone, so the parent can stop drawing it.
 */
export const useOverlay = (onClosed: () => void) => {
  const [open, setOpen] = useState(false);
  const closing = useRef(false);
  const after = useRef<() => void>(undefined);

  // Drawn closed first, so the opening has somewhere to move from.
  useEffect(() => setOpen(true), []);

  /** Give `then` to open something else once this has gone, in place of `onClosed`. */
  const close = (then?: () => void) => {
    closing.current = true;
    after.current = then;
    setOpen(false);
  };

  const handleOpenChange = (next: boolean) => {
    if (!next) close();
  };

  const handleOpenChangeComplete = (next: boolean) => {
    if (next || !closing.current) return;
    closing.current = false;
    if (after.current) after.current();
    else onClosed();
  };

  return { open, close, handleOpenChange, handleOpenChangeComplete };
};

export type Overlay = ReturnType<typeof useOverlay>;
