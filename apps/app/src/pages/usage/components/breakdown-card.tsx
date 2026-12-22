import type { UsageByKind, UsageKind } from "@/types";

import { KIND_META, KIND_ORDER } from "@/constant/usage-data";
import { formatCompact, formatNumber, formatPercent, formatUsd } from "@/utils/format-cost";

const KindCell = ({ kind }: { kind: UsageKind }) => {
  const meta = KIND_META[kind];
  return (
    <span className="row flex-nowrap gap-2.5">
      <span className="swatch" style={{ opacity: meta.shade }} aria-hidden="true" />
      <span className="fw-medium">{meta.name}</span>
      <span className="t-sub">{meta.desc}</span>
    </span>
  );
};

interface BreakdownCardProps {
  byKind: UsageByKind[];
  totalCost: number;
  isLoading: boolean;
}

export const BreakdownCard = ({ byKind, totalCost, isLoading }: BreakdownCardProps) => {
  // While loading, the kinds are known, so the rows show them for real.
  const rows: UsageByKind[] = isLoading
    ? KIND_ORDER.map((kind) => ({ kind, requests: 0, tokens: 0, costUsd: 0 }))
    : [...byKind].sort((a, b) => b.costUsd - a.costUsd);

  return (
    <section className="panel panel-pad grid gap-3" aria-labelledby="breakdown-title">
      <div className="row justify-between">
        <h2 id="breakdown-title" className="t-section">
          Breakdown by type
        </h2>
        <span className="t-note" data-value>
          {formatUsd(totalCost)} total
        </span>
      </div>
      <div className="stack-bar" aria-hidden="true">
        {rows.map((row) => (
          <span
            key={row.kind}
            className="stack-seg"
            style={{ width: `${totalCost ? (row.costUsd / totalCost) * 100 : 0}%`, opacity: KIND_META[row.kind].shade }}
          />
        ))}
      </div>
      <div className="table-scroll" data-lenis-prevent-horizontal>
        <table className="data-table data-table-grid">
          <thead>
            <tr>
              <th>Type</th>
              <th className="cell-number">Requests</th>
              <th className="cell-number">Tokens</th>
              <th className="cell-number">Share</th>
              <th className="cell-number">Cost</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.kind}>
                <td>
                  <KindCell kind={row.kind} />
                </td>
                <td data-label="Requests" className="cell-number">
                  {formatNumber(row.requests)}
                </td>
                <td data-label="Tokens" className="cell-number">
                  {formatCompact(row.tokens)}
                </td>
                <td data-label="Share" className="cell-number t-sub">
                  {formatPercent(totalCost ? row.costUsd / totalCost : 0)}
                </td>
                <td data-label="Cost" className="cell-number fw-medium">
                  {formatUsd(row.costUsd)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};
