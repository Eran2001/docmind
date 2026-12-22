import { flushSync } from "react-dom";

import { prefersReducedMotion } from "@/lib/motion";

const DURATION_MS = 1100;
const FRAMES = 36;
const POINTS = 180;
/* The shape of the water's edge, in screen pixels. */
const WAVE_HEIGHT = 46;
const WAVE_LENGTH = 520;

/* The edge is measured along two lines: `across` runs from the top right corner to the bottom left,
   and `along` runs beside the wave, from the top left towards the bottom right. */
const waveGeometry = (width: number, height: number) => {
  const length = Math.hypot(width, height);
  const along = { x: width / length, y: height / length };
  const across = { x: -height / length, y: width / length };
  return {
    farthest: (2 * width * height) / length,
    alongFrom: -(width * width) / length - WAVE_LENGTH,
    alongTo: (height * height) / length + WAVE_LENGTH,
    point: (a: number, s: number) => `${(width + across.x * s + along.x * a).toFixed(1)}px ${(across.y * s + along.y * a).toFixed(1)}px`,
  };
};

/** The part of the new colours already uncovered, `progress` being how far the wave has travelled. */
const waveShape = (progress: number, width: number, height: number) => {
  const { farthest, alongFrom, alongTo, point } = waveGeometry(width, height);
  const reach = WAVE_HEIGHT * 1.5;
  const front = -reach + progress * (farthest + reach * 2);
  const roll = progress * Math.PI * 4;
  const behind = -farthest - WAVE_LENGTH;

  const edge = Array.from({ length: POINTS + 1 }, (_, index) => {
    const a = alongFrom + ((alongTo - alongFrom) * index) / POINTS;
    const swell = Math.sin((a / WAVE_LENGTH) * Math.PI * 2 + roll) * WAVE_HEIGHT;
    const ripple = Math.sin((a / WAVE_LENGTH) * Math.PI * 5 - roll * 1.4) * (WAVE_HEIGHT / 4);
    return point(a, front + swell + ripple);
  });

  return `polygon(${[...edge, point(alongTo, behind), point(alongFrom, behind)].join(", ")})`;
};

const easeInOut = (t: number) => 0.5 - Math.cos(Math.PI * t) / 2;

/**
 * Changes between light and dark with a sea wave that rolls from the top right to the bottom left.
 * Browsers without view transitions, and people who ask for less motion, get a plain change.
 */
export const changeThemeWithWave = (change: () => void) => {
  if (prefersReducedMotion() || typeof document.startViewTransition !== "function") {
    change();
    return;
  }
  const root = document.documentElement;
  root.setAttribute("data-theme-wave", "");
  const transition = document.startViewTransition(() => flushSync(change));
  const clipPath = Array.from({ length: FRAMES + 1 }, (_, index) => waveShape(easeInOut(index / FRAMES), window.innerWidth, window.innerHeight));

  transition.ready
    .then(() => {
      root.animate({ clipPath }, { duration: DURATION_MS, easing: "linear", fill: "both", pseudoElement: "::view-transition-new(root)" });
    })
    .catch(() => undefined);
  transition.finished.finally(() => root.removeAttribute("data-theme-wave"));
};
