import type { AdminTopUser } from "@/types";

import { Avatar } from "@/components/shared/person";

import { formatCompact, formatNumber, formatUsd } from "@/utils/format-cost";

const PLACEHOLDER_USERS: AdminTopUser[] = Array.from({ length: 5 }, (_, index) => ({
  resourceId: `placeholder-${index}`,
  name: "Loading the name",
  email: "loading@example.com",
  requests: 120,
  tokens: 48000,
  costUsd: 1.25,
}));

interface TopUsersCardProps {
  users: AdminTopUser[];
  isLoading: boolean;
}

export const TopUsersCard = ({ users, isLoading }: TopUsersCardProps) => {
  const rows = (isLoading ? PLACEHOLDER_USERS : users).slice(0, 10);
  const top = rows.reduce((most, user) => Math.max(most, user.costUsd), 0);

  return (
    <section className="panel panel-column" aria-labelledby="top-users-title">
      <div className="panel-pad row justify-between">
        <h2 id="top-users-title" className="t-section">
          Top 10 users
        </h2>
        <span className="t-note">by cost</span>
      </div>
      <div className="table-scroll" data-lenis-prevent-horizontal>
        <table className="data-table data-table-grid">
          <thead>
            <tr>
              <th>User</th>
              <th className="cell-number">Requests</th>
              <th className="cell-number">Tokens</th>
              <th className="cell-number">Cost</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((user) => (
              <tr key={user.resourceId}>
                <td>
                  <span className="who">
                    <Avatar name={user.name} />
                    <span className="grid min-w-0">
                      <span className="who-name">{user.name}</span>
                      <span className="who-meta">{user.email}</span>
                    </span>
                  </span>
                </td>
                <td data-label="Requests" className="cell-number">
                  {formatNumber(user.requests)}
                </td>
                <td data-label="Tokens" className="cell-number">
                  {formatCompact(user.tokens)}
                </td>
                <td data-label="Cost" className="cell-number">
                  <span className="row flex-nowrap justify-end gap-3">
                    <span className="meter w-18" aria-hidden="true">
                      <span className="meter-fill" style={{ width: `${top ? Math.round((user.costUsd / top) * 100) : 0}%` }} />
                    </span>
                    <span className="fw-medium min-w-16 text-right">{formatUsd(user.costUsd)}</span>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!isLoading && rows.length === 0 && <p className="t-sub py-10 text-center">No users in this period.</p>}
      </div>
    </section>
  );
};
