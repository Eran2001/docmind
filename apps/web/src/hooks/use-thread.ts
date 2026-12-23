import { useCallback, useEffect, useRef, type RefObject } from "react";

import { drawThread } from "@/lib/thread";
import { prefersReducedMotion } from "@/utils/prefers-reduced-motion";

interface ThreadRefs {
  scene: RefObject<HTMLDivElement | null>;
  chip: RefObject<HTMLButtonElement | null>;
  target: RefObject<HTMLSpanElement | null>;
  line: RefObject<SVGPathElement | null>;
}

const FOLLOW_MS = 650;

/** Keeps the thread joined to its two ends while the page moves under the pointer. Returns the way to ask for a redraw. */
export const useThread = ({ scene, chip, target, line }: ThreadRefs) => {
  const frame = useRef(0);
  const until = useRef(0);

  const follow = useCallback(() => {
    until.current = Date.now() + FOLLOW_MS;
    if (frame.current) return;
    const tick = () => {
      drawThread(scene.current, chip.current, target.current, line.current);
      frame.current = Date.now() < until.current ? requestAnimationFrame(tick) : 0;
    };
    frame.current = requestAnimationFrame(tick);
  }, [scene, chip, target, line]);

  useEffect(() => {
    follow();
    void document.fonts?.ready.then(follow);
    const observer = new ResizeObserver(follow);
    if (scene.current) observer.observe(scene.current);
    return () => {
      cancelAnimationFrame(frame.current);
      frame.current = 0;
      observer.disconnect();
    };
  }, [follow, scene]);

  return { follow, isCalm: prefersReducedMotion };
};
