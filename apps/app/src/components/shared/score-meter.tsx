/** A score from 0 to 1 with a small bar. Below 0.7 it turns amber. */
export const ScoreMeter = ({ score }: { score?: number }) => {
  if (score === undefined) return <span className="t-sub">—</span>;
  const isLow = score < 0.7;

  return (
    <span className="row flex-nowrap gap-2.5">
      <span className={isLow ? "t-code t-warning fw-medium" : "t-code fw-medium"}>{score.toFixed(2)}</span>
      <span className="meter w-16" aria-hidden="true">
        <span className={isLow ? "meter-fill fill-warn" : "meter-fill"} style={{ width: `${Math.round(score * 100)}%` }} />
      </span>
    </span>
  );
};
