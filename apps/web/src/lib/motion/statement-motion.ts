import { gsap } from "@/lib/gsap";

/** The big sentence fills in word by word as it scrolls up, then the yellow marker sweeps in under the last words. */
export const setupStatement = () => {
  const scrollTrigger = { trigger: ".statement h2", start: "top 80%", end: "bottom 45%", scrub: 0.6 };
  gsap.fromTo(".statement .w", { "--on": 0 }, { "--on": 1, stagger: 0.1, ease: "none", scrollTrigger });
  gsap.fromTo(".statement .hl", { "--hl": 0 }, { "--hl": 1, ease: "power2.in", scrollTrigger });
};
