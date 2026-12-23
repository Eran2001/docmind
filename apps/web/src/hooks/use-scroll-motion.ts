import { useEffect, type RefObject } from "react";

import { gsap, ScrollTrigger } from "@/lib/gsap";
import { setupBarTone } from "@/lib/motion/bar-motion";
import { setupHero } from "@/lib/motion/hero-motion";
import { setupPile } from "@/lib/motion/pile-motion";
import { setupCapsule, setupReveals } from "@/lib/motion/reveal-motion";
import { setupStatement } from "@/lib/motion/statement-motion";
import { prefersReducedMotion } from "@/utils/prefers-reduced-motion";

/** Starts every scroll animation of the page and removes them all when the page goes away. People who ask for less motion get the page as it is. */
export const useScrollMotion = (page: RefObject<HTMLElement | null>) => {
  useEffect(() => {
    if (prefersReducedMotion() || !page.current) return;
    const context = gsap.context(() => {
      setupBarTone();
      setupHero();
      setupStatement();
      setupPile();
      setupReveals();
      setupCapsule();
    }, page.current);
    /* Web fonts change how lines wrap, so the positions are measured again once they are in. */
    void document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => context.revert();
  }, [page]);
};
