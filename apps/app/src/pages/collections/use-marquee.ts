import { useState, type PointerEvent, type RefObject } from "react";

interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

const toBox = (ax: number, ay: number, bx: number, by: number): Box => ({ left: Math.min(ax, bx), top: Math.min(ay, by), width: Math.abs(ax - bx), height: Math.abs(ay - by) });

const touches = (box: Box, rect: DOMRect) => rect.left < box.left + box.width && rect.right > box.left && rect.top < box.top + box.height && rect.bottom > box.top;

const idsInside = (field: HTMLElement, box: Box) =>
  [...field.querySelectorAll<HTMLElement>("[data-folder-id]")].filter((folder) => touches(box, folder.getBoundingClientRect())).map((folder) => folder.dataset.folderId ?? "");

/** Drag a box over empty space to pick every folder it touches. A mouse only: a finger scrolls, and ticks the folders one by one. */
export const useMarquee = (field: RefObject<HTMLElement | null>, isOn: boolean, onPick: (ids: string[]) => void) => {
  const [box, setBox] = useState<Box | null>(null);

  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    const root = field.current;
    const isEmptySpace = !(event.target as HTMLElement).closest("button, a, input, [data-folder-id]");
    if (!root || !isOn || event.pointerType !== "mouse" || event.button !== 0 || !isEmptySpace) return;
    const { clientX, clientY } = event;

    const handleMove = (move: globalThis.PointerEvent) => {
      const next = toBox(clientX, clientY, move.clientX, move.clientY);
      if (next.width < 4 && next.height < 4) return;
      setBox(next);
      onPick(idsInside(root, next));
    };
    const handleUp = () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
      setBox(null);
    };
    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
  };

  return { box, handlePointerDown };
};
