export interface Step {
  number: string;
  title: string;
  text: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Detail {
  title: string;
  text: string;
}

export interface Point {
  x: number;
  y: number;
}

/** "h" joins two boxes side to side, "v" top to bottom. */
export type ArchAxis = "h" | "v";

export interface ArchLayout {
  width: number;
  height: number;
  nodeWidth: number;
  nodeHeight: number;
}

export interface ArchNode {
  id: string;
  name: string;
  note: string;
  isHub?: boolean;
  /** Top-left corner in the wide drawing and in the narrow one. */
  wide: Point;
  narrow: Point;
}

export interface ArchEdge {
  from: string;
  to: string;
  wide: ArchAxis;
  narrow: ArchAxis;
}

export interface FlowPath {
  id: string;
  label: string;
  text: string;
  steps: string[];
  /** The one step that gets the highlighter: only citations are ever marked. */
  marked?: string;
}

export interface EvalScore {
  label: string;
  value: string;
  change: string;
  isUp: boolean;
}
