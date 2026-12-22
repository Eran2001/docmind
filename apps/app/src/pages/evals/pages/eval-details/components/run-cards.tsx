import type { EvalRun } from "@/types";

import * as Icon from "@/components/icons";

import { formatSigned, formatUsd, percentChange } from "@/utils/format-cost";

interface CardSpec {
  label: string;
  value: number | null;
  previous: number | null | undefined;
  format: (value: number) => string;
  lowerIsBetter?: boolean;
  note: string;
}

const RunCard = ({ label, value, previous, format, lowerIsBetter, note, isLoading }: CardSpec & { isLoading: boolean }) => {
  const delta = value !== null && previous != null ? percentChange(value, previous) : null;
  const isGood = delta === null ? null : lowerIsBetter ? delta < 0 : delta > 0;
  const tone = delta === 0 ? "tone-mute" : isGood ? "tone-ok" : "tone-bad";

  return (
    <div className="stat-cell">
      <span className="t-note">{label}</span>
      <div className="row flex-nowrap justify-between">
        <span className="t-stat">{value === null || isLoading ? "—" : format(value)}</span>
        {delta !== null && !isLoading && (
          <span className={`badge ${tone}`}>
            {delta >= 0 ? <Icon.ArrowUpRight size={12} /> : <Icon.ArrowDown size={12} />}
            {formatSigned(delta)}
          </span>
        )}
      </div>
      <span className="t-small">{note}</span>
    </div>
  );
};

/** `previous` is the next-older finished run, used for the trend badges. */
export const RunCards = ({ run, previous }: { run: EvalRun | undefined; previous: EvalRun | undefined }) => {
  const isLoading = !run || run.status !== "done";
  const note = previous ? `vs run #${previous.number}` : "first run";
  const twoDecimals = (value: number) => value.toFixed(2);
  const specs: CardSpec[] = [
    { label: "Correctness", value: run?.avgCorrectness ?? null, previous: previous?.avgCorrectness, format: twoDecimals, note },
    { label: "Faithfulness", value: run?.avgFaithfulness ?? null, previous: previous?.avgFaithfulness, format: twoDecimals, note },
    { label: "Retrieval hit rate", value: run?.retrievalHitRate ?? null, previous: previous?.retrievalHitRate, format: twoDecimals, note },
    {
      label: "Cost",
      value: run?.totalCostUsd ?? null,
      previous: previous?.totalCostUsd,
      format: (value) => formatUsd(value, 3),
      lowerIsBetter: true,
      note: "judge + answer tokens",
    },
  ];

  return (
    <div className="stat-strip">
      {specs.map((spec) => (
        <RunCard key={spec.label} {...spec} isLoading={isLoading} />
      ))}
    </div>
  );
};
