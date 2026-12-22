/** 0 before `from`, 1 after `to`, and a straight line between. Each part of the demo window runs on its own ramp. */
export const ramp = (progress: number, from: number, to: number) => Math.min(1, Math.max(0, (progress - from) / (to - from)));

/** The first part of a string, as long as `amount` (0 to 1) of it. */
export const reveal = (text: string, amount: number) => text.slice(0, Math.round(text.length * amount));
