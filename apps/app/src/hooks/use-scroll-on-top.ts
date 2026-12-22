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
    scheduleScrollToTop();

    // Only a new page. A tab, a list page or an opened message changes just the end of the address.
    const unsubscribe = router.subscribe("onResolved", ({ pathChanged }) => {
      if (pathChanged) scheduleScrollToTop();
    });

    return unsubscribe;
  }, [router]);
};
