import { useRef, useState } from "react";

import { attempt } from "@/utils/attempt";

/*
 * Shows a button's loading state around a save, until the request answers. A second press while one
 * is running does nothing, so nothing is saved twice.
 */
export const usePendingAction = () => {
  const [isPending, setPending] = useState(false);
  const busy = useRef(false);

  const run = async (action: () => void | Promise<void>) => {
    if (busy.current) return;
    busy.current = true;
    setPending(true);
    await attempt(action);
    busy.current = false;
    setPending(false);
  };

  return { isPending, run };
};
