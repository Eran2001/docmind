import { useEffect, useState, type RefObject } from "react";

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * How far the page has scrolled through a tall section: 0 when its top reaches the top of the screen,
 * 1 when its bottom reaches the bottom. For someone who asked for less motion it is 1 straight away,
 * so the section shows its finished picture.
 */
export const useSectionProgress = (ref: RefObject<HTMLElement | null>) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const span = rect.height - window.innerHeight;
      setProgress(span <= 0 ? 1 : clamp(-rect.top / span));
    };
    const handleScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [ref]);

  return progress;
};
