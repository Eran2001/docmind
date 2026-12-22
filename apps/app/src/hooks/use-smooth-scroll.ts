import { useEffect } from "react";

import { startSmoothScroll } from "@/lib/smooth-scroll";

export const useSmoothScroll = () => {
  useEffect(() => startSmoothScroll(), []);
};
