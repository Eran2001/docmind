import { flushSync } from "react-dom";

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const canTransition = () => !prefersReducedMotion() && typeof document.startViewTransition === "function";

/** Makes a change with a cross-fade from the old screen to the new one, such as a table turning into cards. */
export const withFade = (change: () => void) => {
  if (!canTransition()) {
    change();
    return;
  }
  const transition = document.startViewTransition(() => flushSync(change));
  // A newer change can cut this one short. The change itself is still made.
  transition.ready.catch(() => undefined);
};
