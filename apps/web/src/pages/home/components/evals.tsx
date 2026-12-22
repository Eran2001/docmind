import { Eyebrow } from "@/components/shared/eyebrow";

import { EVAL_POINTS, EVAL_RUN, EVAL_SCORES } from "@/constant/evals-data";

export const Evals = () => (
  <section id="evals" className="section section-split" aria-labelledby="evals-title">
    <div>
      <Eyebrow>Evals</Eyebrow>
      <h2 id="evals-title" className="section-title">
        Know when quality drops, not after someone complains
      </h2>
      <ul className="points">
        {EVAL_POINTS.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </div>
    <figure className="eval-card" aria-label="An example eval run">
      <figcaption>
        <b>{EVAL_RUN.title}</b>
        <span className="tag">{EVAL_RUN.tag}</span>
      </figcaption>
      <div className="scores">
        {EVAL_SCORES.map((score) => (
          <div key={score.label} className="score">
            <span>{score.label}</span>
            <b>{score.value}</b>
            <i className={score.isUp ? "delta delta-up" : "delta"}>{score.change}</i>
          </div>
        ))}
      </div>
      <div className="eval-row">
        <p className="eval-q">{EVAL_RUN.question}</p>
        <p>
          <span className="eval-label">Expected</span> {EVAL_RUN.expected}
        </p>
        <p>
          <span className="eval-label">Generated</span> {EVAL_RUN.generated}
        </p>
        <p className="eval-judge">{EVAL_RUN.reasoning}</p>
      </div>
    </figure>
  </section>
);
