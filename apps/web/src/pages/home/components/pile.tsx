import type { CSSProperties } from "react";

import { PILE_CARDS, PILE_TITLE } from "@/constant/pile-data";

/** Pinned while it plays: passages from different files land one by one on a pile behind the title. */
export const Pile = () => (
  <section className="pile" aria-label="Every claim points to one page">
    <div className="pile-stage">
      <p className="pile-title" aria-hidden="true">
        {PILE_TITLE.map((line, position) => (
          <span key={line}>{position === PILE_TITLE.length - 1 ? <i className="hl hl-big">{line}</i> : line}</span>
        ))}
      </p>
      {PILE_CARDS.map((card, position) => (
        <figure
          key={card.file}
          className="pile-card"
          style={{ width: `${card.scale * 17}em`, zIndex: position + 1, "--x": card.x, "--y": card.y, "--turn": card.turn } as CSSProperties}
        >
          <figcaption>{card.file}</figcaption>
          <p>
            {card.before}
            <span className="hl">{card.mark}</span>
            {card.after}
          </p>
          <span className="pile-shade" aria-hidden="true" />
        </figure>
      ))}
    </div>
  </section>
);
