import type { UsageByKind } from "@/types";

import { KIND_META, KIND_ORDER } from "@/constant/usage-data";
import { formatUsd } from "@/utils/format-cost";

interface ByTypeProps {
  byKind: UsageByKind[];
  isLoading: boolean;
}

/** Where the money went: one bar for each kind of model call, longest first. */
export const ByType = ({ byKind, isLoading }: ByTypeProps) => {
  const rows: UsageByKind[] = isLoading ? KIND_ORDER.map((kind) => ({ kind, requests: 0, tokens: 0, costUsd: 0 })) : [...byKind].sort((a, b) => b.costUsd - a.costUsd);
  const total = rows.reduce((sum, row) => sum + row.costUsd, 0);

  return (
    <section className="pn by-type" aria-labelledby="by-type-title">
      <h2 id="by-type-title">By type</h2>
      <div className="by-type-list">
        {rows.map((row) => (
          <div key={row.kind}>
            <div className="by-type-head">
              <span>
                {KIND_META[row.kind].name} <span className="t-sub">· {KIND_META[row.kind].desc}</span>
              </span>
              <b>{formatUsd(row.costUsd, 3)}</b>
            </div>
            <div className="by-type-track">
              <i style={{ width: `${total ? (row.costUsd / total) * 100 : 0}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
