import type { CSSProperties } from "react";

import { PILE_CARDS } from "@/constant/pile-data";

/** Which passages sit in the hero row. They come from different files, to hint at the page behind every answer. */
const FLOATERS = [
  { card: PILE_CARDS[0], dy: 0, turn: -4 },
  { card: PILE_CARDS[1], dy: 1.6, turn: 3 },
  { card: PILE_CARDS[3], dy: 0.4, turn: -2 },
  { card: PILE_CARDS[4], dy: 2, turn: 4 },
  { card: PILE_CARDS[5], dy: 0.6, turn: -3 },
];

/** Each card is 19.5% wide, so five of them with an equal gap start 20.1% apart and fill the row. */
const STEP = 20.1;

/** Five passages drift in a row under the headline. Decoration only: the same passages play again further down. */
export const HeroFloat = () => (
  <div className="hero-float" aria-hidden="true">
    {FLOATERS.map(({ card, dy, turn }, position) => (
      <figure key={card.file} className="float-card" style={{ left: `${position * STEP}%`, "--dy": dy, "--turn": turn, "--delay": `${0.45 + position * 0.12}s` } as CSSProperties}>
        <div className="float-inner">
          <figcaption>{card.file}</figcaption>
          <p>
            {card.before}
            <span className="hl">{card.mark}</span>
            {card.after}
          </p>
        </div>
      </figure>
    ))}
  </div>
);
