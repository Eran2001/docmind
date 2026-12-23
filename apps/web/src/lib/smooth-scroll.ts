import Lenis from "lenis";

import { gsap, ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "@/utils/prefers-reduced-motion";

/* Settings from the Scroll Animation Playbook. The offset keeps targets clear of the fixed bar. */
const ANCHOR_SCROLL = { offset: 0, duration: 1.6 };

let lenis: Lenis | null = null;

const handleAnchorClick = (event: MouseEvent) => {
  const opensElsewhere = event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey;
  if (event.defaultPrevented || opensElsewhere) return;
  if (!(event.target instanceof Element)) return;
  const hash = event.target.closest('a[href^="#"]')?.getAttribute("href") ?? "";
  /* The hero stays pinned at the top, so scrolling "to" it would go nowhere: #top means the very top of the page. */
  if (hash === "#top") {
    event.preventDefault();
    scrollToTop();
    window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    return;
  }
  if (!lenis) return;
  const target = hash.length > 1 ? document.querySelector<HTMLElement>(hash) : null;
  if (!target) return;
  event.preventDefault();
  lenis.scrollTo(target, ANCHOR_SCROLL);
  window.history.replaceState(window.history.state, "", hash);
};

/** Starts smooth scrolling and returns the way to stop it. The glide runs on the GSAP ticker so the scroll animations follow it frame for frame. People who ask for less motion keep normal scrolling. */
export const startSmoothScroll = () => {
  document.addEventListener("click", handleAnchorClick);
  if (prefersReducedMotion()) return () => document.removeEventListener("click", handleAnchorClick);
  const glide = new Lenis({ lerp: 0.08, smoothWheel: true, autoRaf: false });
  const handleTick = (time: number) => glide.raf(time * 1000);
  lenis = glide;
  glide.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(handleTick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    document.removeEventListener("click", handleAnchorClick);
    gsap.ticker.remove(handleTick);
    glide.destroy();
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
