import { useEffect } from "react";

import { jumpToTop } from "@/lib/smooth-scroll";

type ScrollRouter = {
  subscribe: (eventType: "onResolved", callback: (event: { pathChanged: boolean }) => void) => () => void;
};

const scheduleScrollToTop = () => {
  requestAnimationFrame(jumpToTop);
};

export const useScrollOnTop = (router: ScrollRouter) => {
  useEffect(() => {
    // Otherwise a reload goes back to where the page was left.
    window.history.scrollRestoration = "manual";
    // An address that names a section starts there.
    if (!window.location.hash) scheduleScrollToTop();

    // A section link changes only the end of the address, and must keep its own scroll.
    return router.subscribe("onResolved", ({ pathChanged }) => {
      if (pathChanged) scheduleScrollToTop();
    });
  }, [router]);
};
