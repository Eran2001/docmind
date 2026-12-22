import Lenis from "lenis";

import { prefersReducedMotion } from "@/utils/prefers-reduced-motion";

/* Settings from the Scroll Animation Playbook. The offset keeps targets clear of the fixed bar. */
const ANCHOR_SCROLL = { offset: -72, duration: 1.6 };

let lenis: Lenis | null = null;

const handleAnchorClick = (event: MouseEvent) => {
  const opensElsewhere = event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey;
  if (!lenis || event.defaultPrevented || opensElsewhere) return;
  if (!(event.target instanceof Element)) return;
  const hash = event.target.closest('a[href^="#"]')?.getAttribute("href") ?? "";
  const target = hash.length > 1 ? document.querySelector<HTMLElement>(hash) : null;
  if (!target) return;
  event.preventDefault();
  lenis.scrollTo(target, ANCHOR_SCROLL);
  window.history.replaceState(window.history.state, "", hash);
};

/** Starts smooth scrolling and returns the way to stop it. People who ask for less motion keep normal scrolling. */
export const startSmoothScroll = () => {
  if (prefersReducedMotion()) return () => {};
  lenis = new Lenis({ lerp: 0.08, smoothWheel: true, autoRaf: true });
  document.addEventListener("click", handleAnchorClick);

  return () => {
    document.removeEventListener("click", handleAnchorClick);
    lenis?.destroy();
    lenis = null;
  };
};

/** Jumps to the top at once, dropping any glide still in progress. */
export const jumpToTop = () => {
  lenis?.scrollTo(0, { immediate: true, force: true });
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
};

export const scrollToTop = () => {
  if (lenis) lenis.scrollTo(0, { duration: ANCHOR_SCROLL.duration });
  else window.scrollTo({ top: 0 });
};
