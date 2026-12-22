import { Fragment } from "react";
import { Link } from "@tanstack/react-router";

export interface Crumb {
  label: string;
  to?: string;
}

export const Breadcrumbs = ({ crumbs }: { crumbs: Crumb[] }) => (
  <nav aria-label="Breadcrumb" className="crumbs-enter flex min-w-0 items-center gap-2">
    {crumbs.map((crumb, index) => (
      <Fragment key={crumb.label}>
        {index > 0 && (
          <span aria-hidden="true" className="t-sub">
            /
          </span>
        )}
        {crumb.to ? (
          <Link to={crumb.to} className="t-link whitespace-nowrap">
            {crumb.label}
          </Link>
        ) : (
          <span aria-current="page" className="t-medium truncate">
            {crumb.label}
          </span>
        )}
      </Fragment>
    ))}
  </nav>
);
