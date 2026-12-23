/** Draws the curve from a citation chip to the passage it points at, in the scene's own coordinates. */
export const drawThread = (root: HTMLElement | null, from: HTMLElement | null, to: HTMLElement | null, path: SVGPathElement | null) => {
  if (!root || !from || !to || !path || !root.offsetWidth) return false;
  const frame = root.getBoundingClientRect();
  // The page tilts and shifts with the pointer, so the frame can be scaled: work in its units.
  const scale = frame.width / root.offsetWidth || 1;
  const start = from.getBoundingClientRect();
  const end = [...to.getClientRects()].sort((a, b) => a.left - b.left)[0];
  if (!start.width || !end) return false;

  const x1 = (start.right - frame.left) / scale;
  const y1 = (start.top + start.height / 2 - frame.top) / scale;
  const x2 = (end.left - frame.left) / scale;
  const y2 = (end.top + end.height / 2 - frame.top) / scale;
  const reach = Math.max(46, Math.abs(x2 - x1) * 0.55);
  path.setAttribute("d", `M${x1} ${y1} C${x1 + reach} ${y1} ${x2 - reach} ${y2} ${x2} ${y2}`);
  return true;
};
