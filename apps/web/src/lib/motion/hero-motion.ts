import { gsap } from "@/lib/gsap";

/* The hero fills the window only on a desktop, so only there does it stay put while the next panel rides over it. */
const DESKTOP = "(min-width: 57rem)";

export const setupHero = () => {
  const media = gsap.matchMedia();
  media.add(DESKTOP, () => {
    const scrub = { trigger: ".showcase", start: "top bottom", end: "top top", scrub: true };
    gsap.to(".hero", { scale: 0.92, transformOrigin: "50% 0%", ease: "none", scrollTrigger: scrub });
    gsap.to(".hero .wrap", { yPercent: -6, ease: "none", scrollTrigger: scrub });
    gsap.fromTo(".hero-dim", { opacity: 0 }, { opacity: 0.7, ease: "none", scrollTrigger: scrub });
  });
};
