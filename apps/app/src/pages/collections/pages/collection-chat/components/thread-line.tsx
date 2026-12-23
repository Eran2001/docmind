import { useEffect, useRef, type RefObject } from "react";

interface ThreadLineProps {
  rootRef: RefObject<HTMLElement | null>;
  /** Changes whenever the open citation changes, so the line draws itself again. */
  watch: string;
}

const FOLLOW_MS = 650;

/** The yellow thread from the open citation in the answer to its passage on the page. It follows scrolling and resizing. */
export const ThreadLine = ({ rootRef, watch }: ThreadLineProps) => {
  const path = useRef<SVGPathElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const line = path.current;
    if (!root || !line) return;
    let frame = 0;
    let until = 0;

    const inside = (rect: DOMRect, box: Element | null) => {
      const bounds = box?.getBoundingClientRect();
      return !!bounds && rect.top + 6 > bounds.top && rect.bottom - 6 < bounds.bottom;
    };

    const draw = () => {
      const from = root.querySelector<HTMLElement>('[data-thread="from"]');
      const to = root.querySelector<HTMLElement>('[data-thread="to"]');
      const fromRect = from?.getClientRects()[0];
      const toRect = to ? [...to.getClientRects()].sort((a, b) => a.left - b.left)[0] : undefined;
      const visible = !!(fromRect && toRect && inside(fromRect, root.querySelector(".log")) && inside(toRect, root.querySelector(".pane-scroll")));
      line.style.visibility = visible ? "visible" : "hidden";
      if (!visible || !from || !fromRect || !toRect) return;

      const base = root.getBoundingClientRect();
      const edge = from.closest("article")?.getBoundingClientRect().right ?? fromRect.right;
      const x1 = edge + 8 - base.left;
      const y1 = fromRect.top + fromRect.height / 2 - base.top;
      const x2 = toRect.left - base.left;
      const y2 = toRect.top + toRect.height / 2 - base.top;
      const reach = Math.max(46, Math.abs(x2 - x1) * 0.55);
      line.setAttribute("d", `M${x1} ${y1} C${x1 + reach} ${y1} ${x2 - reach} ${y2} ${x2} ${y2}`);
    };

    const follow = () => {
      until = Date.now() + FOLLOW_MS;
      if (frame) return;
      const tick = () => {
        draw();
        frame = Date.now() < until ? requestAnimationFrame(tick) : 0;
      };
      frame = requestAnimationFrame(tick);
    };

    follow();
    const observer = new ResizeObserver(follow);
    observer.observe(root);
    root.addEventListener("scroll", follow, true);
    window.addEventListener("resize", follow);
    if (document.fonts?.ready) void document.fonts.ready.then(follow);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      root.removeEventListener("scroll", follow, true);
      window.removeEventListener("resize", follow);
    };
  }, [rootRef, watch]);

  return (
    <svg className="thread-svg" aria-hidden>
      <defs>
        <marker id="thread-dot" markerWidth="4" markerHeight="4" refX="2" refY="2" overflow="visible">
          <circle cx="2" cy="2" r="2" fill="var(--dm-mark)" />
        </marker>
      </defs>
      <path key={watch} ref={path} className="thread-path" markerStart="url(#thread-dot)" pathLength={1} d="M0 0" />
    </svg>
  );
};
