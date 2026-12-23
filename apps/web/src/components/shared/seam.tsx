import { useEffect, useRef } from "react";

import { createSeam } from "@/lib/seam";

/** A thin marker between two sections. `tone` is the colour variable of the section that follows it, and `seed` shapes its waves. */
export const Seam = ({ tone, seed }: { tone: string; seed: number }) => {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!host.current) return;
    const color = getComputedStyle(host.current).getPropertyValue(tone).trim();
    return createSeam(host.current, color, seed);
  }, [tone, seed]);

  return <div className="seam" ref={host} aria-hidden="true" />;
};
