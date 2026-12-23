import { useCallback, useEffect, useRef, useState } from "react";

export const UNDO_WINDOW_MS = 6000;

/**
 * Deleting is real and cannot be taken back, so nothing is sent at once: the records leave the list, and the delete is sent
 * when the undo window ends (or when the page is left). Undo inside the window puts them back and nothing was ever deleted.
 */
export const useUndoableDelete = (send: (ids: string[]) => Promise<void>) => {
  const [hidden, setHidden] = useState<string[]>([]);
  const [waiting, setWaiting] = useState<string[]>([]);
  const timer = useRef(0);
  const queued = useRef<string[]>([]);
  const sender = useRef(send);
  sender.current = send;

  const release = useCallback((ids: string[]) => setHidden((current) => current.filter((id) => !ids.includes(id))), []);

  const flush = useCallback(() => {
    window.clearTimeout(timer.current);
    const ids = queued.current;
    queued.current = [];
    setWaiting([]);
    if (ids.length > 0) void sender.current(ids).finally(() => release(ids));
  }, [release]);

  const start = (ids: string[]) => {
    flush();
    queued.current = ids;
    setWaiting(ids);
    setHidden((current) => [...current, ...ids]);
    timer.current = window.setTimeout(flush, UNDO_WINDOW_MS);
  };

  const undo = () => {
    window.clearTimeout(timer.current);
    release(queued.current);
    queued.current = [];
    setWaiting([]);
  };

  useEffect(() => flush, [flush]);

  return { hidden, waiting, start, undo };
};
