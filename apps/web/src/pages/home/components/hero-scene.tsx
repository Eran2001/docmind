import { useRef, useState, type MouseEvent } from "react";

import { HERO_QUESTIONS } from "@/constant/hero-data";
import { useThread } from "@/hooks/use-thread";

/** Three questions to try. The page, the answer and the thread between them change with each. */
export const HeroScene = () => {
  const [index, setIndex] = useState(0);
  const [hasPlayed, setPlayed] = useState(false);
  const scene = useRef<HTMLDivElement>(null);
  const chip = useRef<HTMLButtonElement>(null);
  const target = useRef<HTMLSpanElement>(null);
  const line = useRef<SVGPathElement>(null);
  const { follow, isCalm } = useThread({ scene, chip, target, line });
  const question = HERO_QUESTIONS[index];
  const passage = question.passage;

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    if (isCalm() || !scene.current) return;
    const box = scene.current.getBoundingClientRect();
    scene.current.style.setProperty("--px", String(((event.clientX - box.left) / box.width - 0.5) * 2));
    scene.current.style.setProperty("--py", String(((event.clientY - box.top) / box.height - 0.5) * 2));
    follow();
  };

  const handleLeave = () => {
    scene.current?.style.setProperty("--px", "0");
    scene.current?.style.setProperty("--py", "0");
    follow();
  };

  const handlePick = (next: number) => {
    setIndex(next);
    setPlayed(true);
    follow();
  };

  const lastCited = question.segments.map((segment) => segment.cited).lastIndexOf(true);

  return (
    <div className="scene" ref={scene} onMouseMove={handleMove} onMouseLeave={handleLeave}>
      <div className="paper sheet sheet-3" aria-hidden="true" />
      <div className="paper sheet sheet-2" aria-hidden="true" />
      {passage ? (
        <div className="paper sheet sheet-1" key={question.prompt}>
          <p className="sheet-file">{question.source}</p>
          <div className="lines lines-top" aria-hidden="true">
            <i className="bar bar-title" />
            <i className="bar" />
            <i className="bar" style={{ width: "94%" }} />
            <i className="bar" style={{ width: "68%" }} />
          </div>
          <p className="sheet-text">
            {passage.before}{" "}
            <span className="hl sweep" ref={target}>
              {passage.mark}
            </span>
            {passage.after}
          </p>
          <div className="lines lines-bottom" aria-hidden="true">
            <i className="bar" style={{ width: "97%" }} />
            <i className="bar" />
            <i className="bar" style={{ width: "88%" }} />
            <i className="bar" style={{ width: "52%" }} />
          </div>
        </div>
      ) : (
        <div className="paper sheet sheet-1" aria-hidden="true">
          <div className="lines lines-blank">
            {[100, 100, 94, 68, 97, 100, 88, 92, 40, 90, 100, 72].map((width, position) => (
              <i key={position} className="bar" style={{ width: `${width}%` }} />
            ))}
          </div>
        </div>
      )}
      <div className="answer-card" aria-live="polite">
        <p className="answer-ask">{question.prompt}</p>
        <p>
          {question.segments.map((segment, position) => (
            <span key={segment.text}>
              {segment.text}{" "}
              {segment.cited && (
                <button type="button" className="chip chip-on" ref={position === lastCited ? chip : undefined} aria-label="Citation 1, shown on the page">
                  1
                </button>
              )}{" "}
            </span>
          ))}
        </p>
      </div>
      <svg className="thread" aria-hidden="true" style={{ visibility: passage ? "visible" : "hidden" }}>
        <path className={hasPlayed ? "thread-path draw" : "thread-path"} pathLength={1} ref={line} d="M0 0" />
      </svg>
      <div className="questions" role="group" aria-label="Questions to try">
        {HERO_QUESTIONS.map((item, position) => (
          <button key={item.prompt} type="button" aria-pressed={position === index} onClick={() => handlePick(position)}>
            {item.prompt}
          </button>
        ))}
      </div>
    </div>
  );
};
