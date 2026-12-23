/** A question passes when the judge scores its answer at or above this. */
export const EVAL_PASS_MARK = 0.7;

export const isPassing = (correctness: number) => correctness >= EVAL_PASS_MARK;
