import { prefersReducedMotion } from "@/utils/prefers-reduced-motion";

const NS = "http://www.w3.org/2000/svg";
const LUMPS = 22;
const BUBBLES = 26;
const WAVE = 22;
const RISE = 240;
const PARALLAX = 0.3;

interface Lump {
  circle: SVGCircleElement;
  phase: number;
  speed: number;
  amp: number;
}
interface Bubble {
  circle: SVGCircleElement;
  x: number;
  offset: number;
  speed: number;
  size: number;
}
interface SeamParts {
  svg: SVGSVGElement;
  rect: SVGRectElement;
  lumps: Lump[];
  bubbles: Bubble[];
}
interface Size {
  width: number;
  height: number;
  viewport: number;
}

const createRandom = (seed: number) => {
  let state = (seed * 2654435761) >>> 0 || 1;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
};

const FILTER = (id: string) => `<defs><filter id="${id}" x="-5%" y="-60%" width="110%" height="220%" color-interpolation-filters="sRGB">
  <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="b"/>
  <feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -11"/></filter></defs>`;

const buildParts = (host: HTMLElement, color: string, seed: number): SeamParts => {
  const random = createRandom(seed);
  const id = `goo-${seed}-${Math.round(random() * 1e6)}`;
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("class", "seam-svg");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML = `${FILTER(id)}<g filter="url(#${id})" fill="${color}"><rect x="-40"/></g>`;
  host.appendChild(svg);
  const group = svg.querySelector("g")!;
  const addCircle = () => group.appendChild(document.createElementNS(NS, "circle"));
  const lumps = Array.from({ length: LUMPS }, () => ({ circle: addCircle(), phase: random() * 6.28, speed: 0.6 + random() * 0.9, amp: 0.5 + random() }));
  const bubbles = Array.from({ length: BUBBLES }, () => ({ circle: addCircle(), x: random(), offset: random(), speed: 0.12 + random() * 0.22, size: 0.4 + random() * 0.9 }));
  return { svg, rect: svg.querySelector("rect")!, lumps, bubbles };
};

const measure = (host: HTMLElement, parts: SeamParts): Size => {
  const width = host.clientWidth;
  const viewport = window.innerHeight;
  const height = Math.round(viewport * 0.55);
  parts.svg.setAttribute("width", String(width));
  parts.svg.setAttribute("height", String(height));
  parts.svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  parts.svg.style.height = `${height}px`;
  parts.rect.setAttribute("width", String(width + 80));
  return { width, height, viewport };
};

const drawLumps = (parts: SeamParts, size: Size, surface: number, radius: number, time: number, activity: number) => {
  parts.lumps.forEach((lump, index) => {
    lump.circle.setAttribute("cx", String((index / (LUMPS - 1)) * size.width));
    lump.circle.setAttribute("cy", String(surface + radius * 0.55 + Math.sin(time * lump.speed + lump.phase) * (6 + activity * WAVE) * lump.amp));
    lump.circle.setAttribute("r", String(radius * (0.85 + 0.25 * Math.sin(time * 0.7 + lump.phase))));
  });
};

const drawBubbles = (parts: SeamParts, size: Size, surface: number, radius: number, time: number, activity: number) => {
  parts.bubbles.forEach((bubble) => {
    const progress = (time * bubble.speed + bubble.offset) % 1;
    const bubbleRadius = (8 + 20 * bubble.size) * (1 - progress) * (0.25 + activity);
    bubble.circle.setAttribute("cx", String(bubble.x * size.width + Math.sin(time * 1.3 + bubble.offset * 9) * 18));
    bubble.circle.setAttribute("cy", String(surface - progress * (40 + activity * RISE) + radius * 0.3));
    bubble.circle.setAttribute("r", String(Math.max(0, bubbleRadius)));
  });
};

const drawFrame = (host: HTMLElement, parts: SeamParts, size: Size, previous: HTMLElement | null, now: number) => {
  const time = now / 1000;
  const reach = Math.min(1, Math.max(0, (size.viewport - host.getBoundingClientRect().top) / (size.viewport * 1.05)));
  const eased = reach * reach * (3 - 2 * reach);
  const activity = Math.sin(Math.PI * reach);
  const radius = (size.width / (LUMPS - 1)) * 0.85;
  const surface = size.height - 18 - eased * (size.height - 18);
  parts.rect.setAttribute("y", String(surface + radius * 0.5));
  parts.rect.setAttribute("height", String(size.height - surface + 40));
  drawLumps(parts, size, surface, radius, time, activity);
  drawBubbles(parts, size, surface, radius, time, activity);
  if (previous) previous.style.transform = `translate3d(0, ${(eased * size.viewport * PARALLAX).toFixed(1)}px, 0)`;
};

/**
 * The next section's colour rises over the one above it as a liquid mass (blurred circles pushed through a sharp threshold).
 * It only moves while it is near the screen. Returns the way to remove it.
 */
export const createSeam = (host: HTMLElement, color: string, seed: number) => {
  if (prefersReducedMotion()) return () => {};
  const parts = buildParts(host, color, seed);
  const previous = host.previousElementSibling as HTMLElement | null;
  let size = measure(host, parts);
  let frame = 0;
  let isNear = false;

  const handleFrame = (now: number) => {
    drawFrame(host, parts, size, previous, now);
    if (isNear) frame = requestAnimationFrame(handleFrame);
  };
  const handleNear = ([entry]: IntersectionObserverEntry[]) => {
    isNear = entry.isIntersecting;
    cancelAnimationFrame(frame);
    if (isNear) frame = requestAnimationFrame(handleFrame);
  };

  handleFrame(performance.now());
  const resize = new ResizeObserver(() => {
    size = measure(host, parts);
  });
  resize.observe(document.documentElement);
  const near = new IntersectionObserver(handleNear, { rootMargin: "100% 0px 100% 0px" });
  near.observe(host);

  return () => {
    isNear = false;
    cancelAnimationFrame(frame);
    near.disconnect();
    resize.disconnect();
    parts.svg.remove();
    if (previous) previous.style.transform = "";
  };
};
