import { useEffect, useRef, type DependencyList } from "react";

const PINNED_WITHIN_PX = 160;

/** Keeps a scroll area pinned to the bottom unless the person scrolled up. */
export const useAutoScroll = <T extends HTMLElement>(deps: DependencyList) => {
  const ref = useRef<T | null>(null);
  const pinned = useRef(true);

  const handleScroll = () => {
    const element = ref.current;
    if (element) pinned.current = element.scrollHeight - element.scrollTop - element.clientHeight < PINNED_WITHIN_PX;
  };

  const scrollToBottom = (force = false) => {
    const element = ref.current;
    if (element && (force || pinned.current)) requestAnimationFrame(() => (element.scrollTop = element.scrollHeight));
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => scrollToBottom(), deps);

  return { ref, handleScroll, scrollToBottom };
};
