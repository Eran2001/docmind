import { useLayoutEffect, useRef, useState, type RefObject } from "react";

/** The width of an element, kept up to date. Null until it has been measured. */
export const useElementWidth = <T extends HTMLElement>(): [RefObject<T | null>, number | null] => {
  const ref = useRef<T | null>(null);
  const [width, setWidth] = useState<number | null>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    setWidth(element.clientWidth);
    const observer = new ResizeObserver(() => setWidth(element.clientWidth));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return [ref, width];
};
