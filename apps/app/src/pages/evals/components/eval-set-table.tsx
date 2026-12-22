import { Link, useNavigate } from "@tanstack/react-router";

import type { EvalSetSummary } from "@/types";

import * as Icon from "@/components/icons";
import { ScoreMeter } from "@/components/shared/score-meter";

import { routes } from "@/config/routes";
import { formatRelative } from "@/utils/format-date";

export const EvalSetTable = ({ sets }: { sets: EvalSetSummary[] }) => {
  const navigate = useNavigate();

  return (
    <div className="table-scroll" data-lenis-prevent-horizontal>
      <table className="data-table data-table-grid stagger-rows">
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
                <Link to={routes.evalSet(set.id)} className="who-name hover:underline" onClick={(event) => event.stopPropagation()}>
                  {set.name}
                </Link>
                <span className="who-meta max-w-90 truncate">{set.description ?? "No description"}</span>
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
                <ScoreMeter score={set.lastRun?.avgCorrectness} />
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
