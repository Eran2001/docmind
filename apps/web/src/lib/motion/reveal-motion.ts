import { gsap, ScrollTrigger } from "@/lib/gsap";

/* Pieces that rise a little as they come into view, in the order they appear on the page. */
const RISE_TARGETS = [
  ".section .eyebrow",
  ".section h2",
  ".section .lead",
  ".statement-cols p",
  ".showcase-title",
  ".showcase-text > *",
  ".scene",
  ".step",
  ".points li",
  ".stage",
  ".srch",
  ".nofind",
  ".evp",
  ".diagram-scroll",
  ".facts > div",
  ".faq",
  ".cta h2",
  ".cta-row",
].join(", ");

export const setupReveals = () => {
  gsap.set(RISE_TARGETS, { y: 48, opacity: 0 });
  ScrollTrigger.batch(RISE_TARGETS, {
    start: "top 90%",
    once: true,
    onEnter: (batch) => gsap.to(batch, { y: 0, opacity: 1, duration: 0.9, ease: "expo.out", stagger: 0.07, overwrite: true, clearProps: "transform" }),
  });
};

/** A tinted section opens out of a capsule as it scrolls up the page. */
export const setupCapsule = () => {
  gsap.utils.toArray<HTMLElement>("[data-capsule]").forEach((section) => {
    gsap.fromTo(
      section,
      { clipPath: "inset(0% 22% 0% 22% round 50vh)" },
      { clipPath: "inset(0% 0% 0% 0% round 0vh)", ease: "none", scrollTrigger: { trigger: section, start: "top bottom", end: "top 15%", scrub: true } },
    );
  });
};
