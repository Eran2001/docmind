import { useRef } from "react";

import { Eyebrow } from "@/components/shared/eyebrow";

import { HOW_STEPS } from "@/constant/how-data";
import { useSectionProgress } from "@/hooks/use-section-progress";

import { DemoWindow } from "./demo-window";

/** Which of the four steps the scroll is in, and how far through it. */
const locate = (progress: number) => {
  const scaled = Math.min(progress * HOW_STEPS.length, HOW_STEPS.length - 0.0001);
  const index = Math.floor(scaled);
  return { index, within: scaled - index };
};

/**
 * "How it works" as a pinned scene. The section is tall; its stage stays on screen while the window plays
 * the four steps as you scroll. For someone who asked for less motion it is an ordinary section with the
 * finished window.
 */
export const HowDemo = () => {
  const section = useRef<HTMLElement>(null);
  const progress = useSectionProgress(section);
  const { index, within } = locate(progress);

  return (
    <section id="how" ref={section} className="how-demo" aria-labelledby="how-title">
      <div className="how-stage">
        <div className="how-copy">
          <Eyebrow>How it works</Eyebrow>
          <h2 id="how-title" className="section-title">
            From a folder of files to an answer you can verify
          </h2>
          <ol className="how-steps">
            {HOW_STEPS.map((step, position) => (
              <li key={step.number} className="how-step" data-state={position === index ? "active" : position < index ? "done" : "next"}>
                <span className="step-number">{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  <span className="how-bar" aria-hidden="true">
                    <i style={{ transform: `scaleX(${position === index ? within : position < index ? 1 : 0})` }} />
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <DemoWindow progress={progress} />
      </div>
    </section>
  );
};
