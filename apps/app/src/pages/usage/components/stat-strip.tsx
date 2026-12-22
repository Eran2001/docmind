import type { StatSpec } from "../use-usage-report";

export const StatStrip = ({ stats }: { stats: StatSpec[] }) => (
  <div className="stat-strip">
    {stats.map((stat) => (
      <div key={stat.label} className="stat-cell">
        <span className="t-note">{stat.label}</span>
        <span className="t-stat" data-value>
          {stat.value}
        </span>
        <span className="row t-small" data-value>
          {stat.delta && (
            <>
              <span className={stat.isGood ? "t-success fw-medium" : "fw-medium"}>{stat.delta}</span>
              <span>vs previous period</span>
            </>
          )}
        </span>
      </div>
    ))}
  </div>
);
