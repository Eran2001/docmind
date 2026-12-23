export interface PileCard {
  file: string;
  before: string;
  mark: string;
  after: string;
  /** Width of the card against the others. */
  scale: number;
  /** Where it lands, as a share of the stage width and height from the centre, and how far it is turned. */
  x: number;
  y: number;
  turn: number;
}

export const PILE_TITLE = ["Every claim.", "One page.", "Checked."];

/** Passages like the ones DocMind finds. The marked words are the evidence behind an answer. */
export const PILE_CARDS: PileCard[] = [
  { file: "Employee handbook · page 14", before: "Every new hire receives ", mark: "25 days of paid time off", after: " per year, accrued monthly.", scale: 1, x: -17, y: -6, turn: -9 },
  { file: "Services agreement · section 4.2", before: "Either party may end this agreement with ", mark: "30 days' written notice", after: ".", scale: 0.92, x: 14, y: 4, turn: 7 },
  { file: "Onboarding guide · page 3", before: "Complete ", mark: "Form W-4", after: " before your first payday.", scale: 1.06, x: -4, y: 9, turn: -3 },
  { file: "Benefits summary · page 7", before: "Contractors are ", mark: "not eligible", after: " for the company health plan.", scale: 0.86, x: 22, y: -10, turn: 12 },
  { file: "Product manual · page 62", before: "Hold the reset button for ", mark: "ten seconds", after: " until the light turns blue.", scale: 0.9, x: -24, y: 12, turn: 5 },
  { file: "Research paper · page 11", before: "The effect held ", mark: "across all three cohorts", after: ".", scale: 1, x: 3, y: -4, turn: -13 },
];
