import { CheckIcon } from "@/components/shared/icons";

import { EVAL_POINTS, EXAMPLE_METRICS } from "@/constant/evals-data";

export const Evals = () => (
  <section className="section" id="evals">
    <div className="wrap split">
      <div>
        <p className="eyebrow">Evals</p>
        <h2 className="h2-medium">Know when quality drops, not after someone complains</h2>
        <ul className="points">
          {EVAL_POINTS.map((point) => (
            <li key={point}>
              <CheckIcon />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="evp">
        <div className="evp-head">
          <h3>Handbook and FAQ basics</h3>
          <span>Example run</span>
        </div>
        <div className="evp-metrics">
          {EXAMPLE_METRICS.map((metric) => (
            <div key={metric.name} className="met">
              <span className="met-name">{metric.name}</span>
              <b>{metric.value}</b>
              <span className={metric.isFlat ? "met-change" : "met-change met-good"}>{metric.change}</span>
            </div>
          ))}
        </div>
        <div className="evp-result">
          <h3>Can contractors enroll in the health plan?</h3>
          <dl>
            <dt>Expected</dt>
            <dd>No, employees only.</dd>
            <dt>Generated</dt>
            <dd>No. The health plan is open to employees only, so contractors can't enroll.</dd>
          </dl>
          <p>Matches the expected answer and is supported by the retrieved passage.</p>
        </div>
      </div>
    </div>
  </section>
);
