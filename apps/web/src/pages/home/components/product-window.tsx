import { WINDOW } from "@/constant/hero-data";

/** The product, drawn with markup: a question, its answer with a citation, and the passage it came from. */
export const ProductWindow = () => (
  <div className="window" role="img" aria-label="DocMind answering a question about paid time off, with the source passage highlighted">
    <div className="window-bar" aria-hidden="true">
      <span />
      <span />
      <span />
      <b>{WINDOW.collection}</b>
    </div>
    <div className="window-body" aria-hidden="true">
      <aside className="window-files">
        <h3>Documents</h3>
        {WINDOW.files.map((name) => (
          <p key={name}>
            <i className="dot-ok" />
            {name}
          </p>
        ))}
      </aside>
      <div className="window-chat">
        <p className="bubble bubble-user">{WINDOW.question}</p>
        <p className="bubble bubble-answer">
          {WINDOW.answerBefore} <sup className="cite">1</sup> {WINDOW.answerAfter} <sup className="cite">1</sup>
        </p>
        <div className="window-input">Ask a follow-up</div>
      </div>
      <aside className="window-source">
        <h3>Source</h3>
        <p className="source-name">
          {WINDOW.sourceName} · {WINDOW.sourcePage}
        </p>
        <p className="passage">
          {WINDOW.passageBefore}
          <mark className="mark">{WINDOW.passageMark}</mark>
          {WINDOW.passageAfter}
        </p>
      </aside>
    </div>
  </div>
);
