import Lenis from "lenis";
import "lenis/dist/lenis.css";

let lenis: Lenis | null = null;

/* An open dialog or side panel locks the page by hiding the overflow of <html> or <body>.
   Lenis must then leave the wheel alone. */
const isPageLocked = () => [document.documentElement, document.body].some((element) => element.style.overflowY === "hidden");

/** Starts smooth scrolling and returns the way to stop it. People who ask for less motion keep normal scrolling. */
export const startSmoothScroll = () => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  lenis = new Lenis({
    lerp: 0.08,
    smoothWheel: true,
    autoRaf: true,
    // The sidebar, menus and long lists scroll on their own.
    allowNestedScroll: true,
    virtualScroll: () => !isPageLocked(),
  });

  return () => {
    lenis?.destroy();
    lenis = null;
  };
};

/** Jumps to the top at once, dropping any glide still in progress. */
export const jumpToTop = () => {
  lenis?.scrollTo(0, { immediate: true, force: true });
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
};
