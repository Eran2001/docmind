import { PILE_CARDS } from "@/constant/pile-data";
import { gsap } from "@/lib/gsap";

const STAGGER = 0.75;

const vw = () => (window.innerWidth / 100) * (window.innerWidth < 700 ? 0.55 : 1);
const vh = () => window.innerHeight / 100;

const placeCards = (cards: HTMLElement[]) => {
  cards.forEach((card, index) => {
    const land = PILE_CARDS[index];
    gsap.set(card, { xPercent: -50, yPercent: -50, x: () => land.x * vw(), y: () => window.innerHeight, rotate: land.turn * 3, force3D: true });
  });
};

const swingIn = (timeline: gsap.core.Timeline, cards: HTMLElement[]) => {
  cards.forEach((card, index) => {
    const land = PILE_CARDS[index];
    const side = index % 2 ? 20 : -20;
    timeline.fromTo(
      card,
      { y: () => window.innerHeight * 0.75, x: () => land.x * 0.4 * vw(), rotate: land.turn * 3 - side },
      { y: () => land.y * vh(), x: () => land.x * vw(), rotate: land.turn, duration: 1 },
      index * STAGGER,
    );
    if (index === 0) return;
    const shades = cards.slice(0, index).map((under) => under.querySelector(".pile-shade"));
    timeline.to(shades, { opacity: (position: number) => Math.min(index - position, 4) * 0.06, duration: 1, ease: "none" }, index * STAGGER);
  });
};

/** Passage cards swing in from below one after another and land on a messy pile while the stage stays pinned. */
export const setupPile = () => {
  const stage = document.querySelector<HTMLElement>(".pile");
  const cards = gsap.utils.toArray<HTMLElement>(".pile-card");
  if (!stage || cards.length === 0) return;
  stage.dataset.live = "true";
  placeCards(cards);
  const timeline = gsap.timeline({
    defaults: { ease: "power3.out", force3D: true },
    scrollTrigger: { trigger: stage, start: "top top", end: "bottom bottom", scrub: 0.8, invalidateOnRefresh: true },
  });
  swingIn(timeline, cards);
  timeline.to(".pile-title", { scale: 0.88, opacity: 0.5, duration: cards.length * STAGGER, ease: "none" }, 0);
};
