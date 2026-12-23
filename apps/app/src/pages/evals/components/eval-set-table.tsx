import { Link, useNavigate } from "@tanstack/react-router";

import type { EvalSetSummary } from "@/types";

import * as Icon from "@/components/icons";

import { isPassing } from "@/constant/eval-pass-mark";
import { routes } from "@/config/routes";
import { formatRelative } from "@/utils/format-date";

export const EvalSetTable = ({ sets }: { sets: EvalSetSummary[] }) => {
  const navigate = useNavigate();

  return (
    <div className="table-scroll" data-lenis-prevent-horizontal>
      <table className="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Collection</th>
            <th className="cell-number">Questions</th>
            <th>Last run score</th>
            <th>Last run</th>
          </tr>
        </thead>
        <tbody>
          {sets.map((set) => (
            <tr key={set.id} className="row-click" onClick={() => navigate({ to: routes.evalSet(set.id) })}>
              <td className="cell-wrap">
                <Link to={routes.evalSet(set.id)} className="cell-link" onClick={(event) => event.stopPropagation()}>
                  {set.name}
                </Link>
                <span className="cell-sub">{set.description ?? "No description"}</span>
              </td>
              <td data-label="Collection">
                <span className="row flex-nowrap gap-1.5">
                  <Icon.Folder size={16} className="t-sub" aria-hidden />
                  {set.collectionName}
                </span>
              </td>
              <td data-label="Questions" className="cell-number">
                {set.questionCount}
              </td>
              <td data-label="Last run score">
                {set.lastRun?.avgCorrectness === undefined ? (
                  <span className="t-sub">—</span>
                ) : (
                  <span className={isPassing(set.lastRun.avgCorrectness) ? "status status-ok" : "status status-warn"}>{set.lastRun.avgCorrectness.toFixed(2)}</span>
                )}
              </td>
              <td data-label="Last run" className="t-sub">
                {set.lastRun ? formatRelative(set.lastRun.finishedAt) : "Never run"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
