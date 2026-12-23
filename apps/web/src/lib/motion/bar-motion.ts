import { ScrollTrigger } from "@/lib/gsap";

type Tone = "hero" | "blue" | "night" | "light" | "mark";

/* What sits under the bar, by section. Later entries win where sections overlap. The hero is not listed: it stays put under the page, so it only counts while nothing has covered it. */
const SECTIONS: [string, Tone][] = [
  ["main .section:not(.section-night)", "light"],
  [".showcase", "blue"],
  [".pile", "blue"],
  [".statement", "night"],
  [".section-night", "night"],
  [".cta", "mark"],
  [".foot", "night"],
];

const PROBE_FROM_TOP = 36;

const toneUnderBar = (): Tone => {
  let found: Tone | null = null;
  SECTIONS.forEach(([selector, tone]) => {
    document.querySelectorAll<HTMLElement>(selector).forEach((section) => {
      const { top, bottom } = section.getBoundingClientRect();
      if (top <= PROBE_FROM_TOP && bottom > PROBE_FROM_TOP) found = tone;
    });
  });
  if (found) return found;
  return window.scrollY < (document.querySelector<HTMLElement>(".hero")?.offsetHeight ?? 0) ? "hero" : "light";
};

/** The bar changes its colours to match the section that is under it, so it can be read all the way down. */
export const setupBarTone = () => {
  const bar = document.querySelector<HTMLElement>(".topbar");
  if (!bar) return;
  const update = () => {
    const tone = toneUnderBar();
    if (bar.dataset.tone !== tone) bar.dataset.tone = tone;
  };
  ScrollTrigger.create({ start: 0, end: "max", onUpdate: update, onRefresh: update });
};
