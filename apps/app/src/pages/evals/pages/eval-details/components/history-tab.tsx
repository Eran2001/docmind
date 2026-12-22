import type { EvalRun } from "@/types";

import { formatUsd } from "@/utils/format-cost";
import { formatDateTime, formatDuration } from "@/utils/format-date";

const twoDecimals = (value: number | null) => (value === null ? "—" : value.toFixed(2));

interface HistoryTabProps {
  runs: EvalRun[];
  selectedId: string | undefined;
  onSelect: (id: string) => void;
}

export const HistoryTab = ({ runs, selectedId, onSelect }: HistoryTabProps) => (
  <section className="panel panel-column">
    <div className="table-scroll" data-lenis-prevent-horizontal>
      <table className="data-table data-table-grid">
        <thead>
          <tr>
            <th>Run</th>
            <th>Started</th>
            <th className="cell-number">Correctness</th>
            <th className="cell-number">Faithfulness</th>
            <th className="cell-number">Hit rate</th>
            <th className="cell-number">Cost</th>
            <th className="cell-number">Duration</th>
          </tr>
        </thead>
        <tbody>
          {runs.map((run) => (
            <tr key={run.id} className="row-click" aria-selected={run.id === selectedId} onClick={() => onSelect(run.id)}>
              <td>
                <span className="row flex-nowrap">
                  <span className="fw-medium">Run #{run.number}</span>
                  {run.id === runs[0]?.id && <span className="badge tone-mute">Latest</span>}
                  {(run.status === "queued" || run.status === "running") && (
                    <span className="badge badge-dot tone-warn">
                      Running {run.progress.done}/{run.progress.total}
                    </span>
                  )}
                </span>
              </td>
              <td data-label="Started" className="t-sub">
                {run.startedAt ? formatDateTime(run.startedAt) : "—"}
              </td>
              <td data-label="Correctness" className="cell-number">
                {twoDecimals(run.avgCorrectness)}
              </td>
              <td data-label="Faithfulness" className="cell-number">
                {twoDecimals(run.avgFaithfulness)}
              </td>
              <td data-label="Hit rate" className="cell-number">
                {twoDecimals(run.retrievalHitRate)}
              </td>
              <td data-label="Cost" className="cell-number">
                {run.totalCostUsd === null ? "—" : formatUsd(run.totalCostUsd, 3)}
              </td>
              <td data-label="Duration" className="cell-number t-sub">
                {run.durationMs === null ? "—" : formatDuration(run.durationMs)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {runs.length === 0 && <p className="t-sub py-10 text-center">No runs yet.</p>}
    </div>
  </section>
);
