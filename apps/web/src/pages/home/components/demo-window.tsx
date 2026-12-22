import type { CSSProperties } from "react";

import { DEMO } from "@/constant/demo-data";
import { ramp, reveal } from "@/lib/ramp";

/* Each part of the window runs on its own stretch of the scroll, from 0 to 1 over the whole section. */
const FILE_IN = 0.01;
const FILE_READY = 0.14;
const TYPING: [number, number] = [0.27, 0.42];
const SEARCHING: [number, number] = [0.44, 0.52];
const ANSWER: [number, number] = [0.53, 0.68];
const CITE = 0.69;
const SOURCE_IN: [number, number] = [0.76, 0.86];
const MARK: [number, number] = [0.87, 0.97];

const fade = (amount: number): CSSProperties => ({ opacity: amount, transform: `translateY(${(1 - amount) * 0.5}rem)` });

const Files = ({ progress }: { progress: number }) => (
  <aside className="demo-files">
    <h3>Documents</h3>
    {DEMO.files.map((name, index) => {
      const isReady = progress >= FILE_READY + index * 0.03;
      return (
        <p key={name} style={fade(ramp(progress, FILE_IN + index * 0.035, FILE_IN + index * 0.035 + 0.05))}>
          <span className={isReady ? "dot-ok" : "dot-wait"} />
          {name}
        </p>
      );
    })}
  </aside>
);

const Chat = ({ progress }: { progress: number }) => {
  const typed = reveal(DEMO.question, ramp(progress, ...TYPING));
  const isTyping = progress > TYPING[0] && progress < TYPING[1];
  const answerAmount = ramp(progress, ...ANSWER);
  const searching = ramp(progress, ...SEARCHING);

  return (
    <div className="demo-chat">
      {typed && (
        <p className="demo-question">
          {typed}
          {isTyping && <i className="demo-caret" />}
        </p>
      )}
      {searching > 0 && answerAmount === 0 && (
        <p className="demo-status" style={fade(searching)}>
          {DEMO.searching}
        </p>
      )}
      {answerAmount > 0 && (
        <p className="demo-answer">
          {reveal(DEMO.answer + DEMO.answerMore, answerAmount)}
          {progress >= CITE && <span className="demo-cite">1</span>}
        </p>
      )}
      <div className="window-input">{DEMO.input}</div>
    </div>
  );
};

const Source = ({ progress }: { progress: number }) => {
  const slide = ramp(progress, ...SOURCE_IN);
  const mark = ramp(progress, ...MARK);

  return (
    <aside className="demo-source" style={{ opacity: slide, transform: `translateX(${(1 - slide) * 1.5}rem)` }}>
      <h3>Source</h3>
      <p className="source-name">{DEMO.sourceName}</p>
      <p className="demo-where">{DEMO.sourceWhere}</p>
      <p className="passage">
        {DEMO.passageBefore}
        <mark className="demo-mark" style={{ backgroundSize: `${mark * 100}% 100%` }}>
          {DEMO.passageMark}
        </mark>
        {DEMO.passageAfter}
      </p>
    </aside>
  );
};

/** The product, replayed by scrolling: documents land, a question is typed, the answer streams in, the source opens. */
export const DemoWindow = ({ progress }: { progress: number }) => (
  <div className="window demo-window" role="img" aria-label={DEMO.label}>
    <div className="window-bar" aria-hidden="true">
      <span />
      <span />
      <span />
      <b>{DEMO.collection}</b>
    </div>
    <div className="demo-body" aria-hidden="true">
      <Files progress={progress} />
      <Chat progress={progress} />
      <Source progress={progress} />
    </div>
  </div>
);
