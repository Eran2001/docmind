import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
/* A phone's address bar showing and hiding changes the window height; the pins should not be measured again for that. */
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger };
