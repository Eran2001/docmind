import { prefersReducedMotion } from "@/lib/motion";

/* Things you can click. A click on plain text or empty space shows nothing. */
const CLICKABLE =
  'button, a[href], [role="button"], [role="tab"], [role="menuitem"], [role="option"], [role="combobox"], [role="switch"], tr.row-click, .card-click';

const OFF = ':disabled, [aria-disabled="true"], [inert], [inert] *';

/* The ring is removed when its animation ends; this is for when that never fires. */
const GIVE_UP_MS = 900;

const showRing = (x: number, y: number) => {
  const ring = document.createElement("span");
  ring.className = "click-ripple";
  ring.setAttribute("aria-hidden", "true");
  ring.style.left = `${x}px`;
  ring.style.top = `${y}px`;
  const remove = () => ring.remove();
  ring.addEventListener("animationend", remove, { once: true });
  window.setTimeout(remove, GIVE_UP_MS);
  document.body.appendChild(ring);
};

/** A soft ring grows from the spot clicked on anything clickable. It never takes the click. */
export const installClickRipple = () => {
  const handlePointerDown = (event: PointerEvent) => {
    if (event.button !== 0 || prefersReducedMotion() || !(event.target instanceof Element)) return;
    const target = event.target.closest(CLICKABLE);
    if (target && !target.matches(OFF)) showRing(event.clientX, event.clientY);
  };
  // Capture, so it still shows when the thing clicked stops the event from going further.
  document.addEventListener("pointerdown", handlePointerDown, true);
};
