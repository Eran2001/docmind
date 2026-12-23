import { formatCompact, formatNumber, formatUsd } from "@/utils/format-cost";

import type { Metric } from "./usage-chart";

interface UsageTilesProps {
  requests: number;
  tokens: number;
  costUsd: number;
  metric: Metric;
  onPick: (metric: Metric) => void;
}

/** Three totals. The first and last pick what the chart draws; tokens are only counted in total. */
export const UsageTiles = ({ requests, tokens, costUsd, metric, onPick }: UsageTilesProps) => (
  <div className="tiles">
    <button type="button" className="tile" aria-pressed={metric === "requests"} onClick={() => onPick("requests")}>
      <span>Requests</span>
      <b data-value>{formatNumber(requests)}</b>
    </button>
    <div className="tile tile-static">
      <span>Tokens</span>
      <b data-value>{formatCompact(tokens)}</b>
    </div>
    <button type="button" className="tile" aria-pressed={metric === "cost"} onClick={() => onPick("cost")}>
      <span>Cost</span>
      <b data-value>{formatUsd(costUsd)}</b>
    </button>
  </div>
);
