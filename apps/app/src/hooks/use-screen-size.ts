import { useEffect, useState } from "react";

export type ScreenSize = "phone" | "tablet" | "desktop";

const readSize = (): ScreenSize => {
  if (window.innerWidth < 768) return "phone";
  return window.innerWidth < 1024 ? "tablet" : "desktop";
};

/** Which size the window is, so the sidebar can fit it. */
export const useScreenSize = () => {
  const [size, setSize] = useState(readSize);

  useEffect(() => {
    const handleResize = () => setSize(readSize());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return size;
};
