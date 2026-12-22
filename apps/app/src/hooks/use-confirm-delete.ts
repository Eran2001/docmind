import { useState } from "react";

/** Holds the record someone has asked to delete, until they confirm or cancel. */
export const useConfirmDelete = <T>() => {
  const [target, setTarget] = useState<T | null>(null);

  return { target, ask: setTarget, cancel: () => setTarget(null) };
};
