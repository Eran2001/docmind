import type { EvalRun, EvalRunDetail } from "@/types";

import { isPassing } from "@/constant/eval-pass-mark";
import { formatSigned, formatUsd, percentChange } from "@/utils/format-cost";

interface TrendProps {
  value: number | null;
  previous: number | null | undefined;
  lowerIsBetter?: boolean;
}

/** The change since the run before. It reads as good or bad, never just up or down. */
const Trend = ({ value, previous, lowerIsBetter = false }: TrendProps) => {
  const delta = value === null ? null : percentChange(value, previous);
  if (delta === null) return null;
  const isGood = lowerIsBetter ? delta < 0 : delta > 0;
  const tone = delta === 0 ? "" : isGood ? "status-ok" : "status-bad";
  return <span className={`status ${tone}`}>{formatSigned(delta)}</span>;
};

interface RunSummaryProps {
  run: EvalRun | undefined;
  previous: EvalRun | undefined;
  /** The graded answers of this run. They are the dots. */
  detail: EvalRunDetail | undefined;
  questionCount: number;
}

const twoDecimals = (value: number | null | undefined) => (value == null ? "–" : value.toFixed(2));

export const RunSummary = ({ run, previous, detail, questionCount }: RunSummaryProps) => {
  const isDone = run?.status === "done";
  const results = detail?.results ?? [];
  const dots = Array.from({ length: Math.max(results.length, questionCount) }, (_, index) => {
    const result = results[index];
    return result ? (isPassing(result.correctness) ? "pass" : "fail") : "wait";
  });
  const passed = results.filter((result) => isPassing(result.correctness)).length;
  const progress = run && !isDone && run.status !== "failed" ? `Grading ${run.progress.done} of ${run.progress.total}` : `${passed} of ${results.length} passed`;

  return (
    <div className="eval-top">
      <section className="pn eval-score">
        <h2>Correctness</h2>
        <div className="eval-big">
          <b>{isDone ? twoDecimals(run.avgCorrectness) : "–"}</b>
          {isDone && <Trend value={run.avgCorrectness} previous={previous?.avgCorrectness} />}
        </div>
        <div className="eval-dots" role="img" aria-label={`${passed} of ${results.length} questions passed`}>
          {dots.map((state, index) => (
            <i key={index} data-state={state} />
          ))}
        </div>
        <p className="eval-progress">{run ? progress : "No runs yet"}</p>
      </section>

      <section className="pn eval-metrics">
        <dl>
          <div>
            <dt>Faithfulness</dt>
            <dd>
              {isDone && <Trend value={run.avgFaithfulness} previous={previous?.avgFaithfulness} />}
              <b>{isDone ? twoDecimals(run.avgFaithfulness) : "–"}</b>
            </dd>
          </div>
          <div>
            <dt>Retrieval hit rate</dt>
            <dd>
              {isDone && <Trend value={run.retrievalHitRate} previous={previous?.retrievalHitRate} />}
              <b>{isDone ? twoDecimals(run.retrievalHitRate) : "–"}</b>
            </dd>
          </div>
          <div>
            <dt>Cost</dt>
            <dd>
              {isDone && <Trend value={run.totalCostUsd} previous={previous?.totalCostUsd} lowerIsBetter />}
              <b>{isDone && run.totalCostUsd !== null ? formatUsd(run.totalCostUsd, 3) : "–"}</b>
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
};
