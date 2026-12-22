import type { ArchAxis } from "@/types/content";

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

const middle = (a: number, b: number) => (a + b) / 2;

/**
 * A smooth line from one box to the next.
 * "h" leaves through the side facing the other box and "v" through the top or bottom, so arrows never cross a node.
 */
export const edgePath = (from: Box, to: Box, axis: ArchAxis) => {
  if (axis === "h") {
    const isRight = to.x > from.x;
    const x1 = isRight ? from.x + from.w : from.x;
    const x2 = isRight ? to.x : to.x + to.w;
    const y1 = from.y + from.h / 2;
    const y2 = to.y + to.h / 2;
    const mx = middle(x1, x2);
    return `M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`;
  }

  const isBelow = to.y > from.y;
  const y1 = isBelow ? from.y + from.h : from.y;
  const y2 = isBelow ? to.y : to.y + to.h;
  const x1 = from.x + from.w / 2;
  const x2 = to.x + to.w / 2;
  const my = middle(y1, y2);
  return `M${x1} ${y1} C${x1} ${my} ${x2} ${my} ${x2} ${y2}`;
};
