import { useContext, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { LinkButton } from "@cloudflare/kumo";

import * as Icon from "@/components/icons";
import { Breadcrumbs, type Crumb } from "@/components/partials/breadcrumbs";

import { CrumbSlotContext } from "@/lib/crumb-slot";
import { PageLoadingContext } from "@/lib/page-loading";

interface PageShellProps {
  crumbs: Crumb[];
  /** True while the page's records are still loading. The page then shows as its own placeholder. */
  isLoading: boolean;
  /** The page fills the screen below the header, such as the chat. */
  fill?: boolean;
  children: ReactNode;
}

/* The placeholder is the real page: the same parts in the same places, with only the values
   shimmering. So nothing moves when they arrive. */
export const PageShell = ({ crumbs, isLoading, fill = false, children }: PageShellProps) => {
  const crumbSlot = useContext(CrumbSlotContext);
  // A page that had to load has already made its entrance, so it does not make it twice.
  const [waited] = useState(isLoading);
  const className = ["app-main", fill && "app-main-fill", isLoading && "skeleton-rows"].filter(Boolean).join(" ");

  return (
    <PageLoadingContext.Provider value={isLoading}>
      <main className={className} aria-busy={isLoading} data-waited={waited && !isLoading ? "" : undefined} inert={isLoading}>
        {crumbSlot && createPortal(<Breadcrumbs key={crumbs.map((crumb) => crumb.label).join("/")} crumbs={crumbs} />, crumbSlot)}
        {children}
      </main>
    </PageLoadingContext.Provider>
  );
};

interface PageHeaderProps {
  title: string;
  description: string;
  /** A short line above the title. */
  eyebrow?: string;
  /** How many records the page holds, shown beside the title. */
  count?: number;
  /** The list this page was opened from. Shows a back arrow left of the title. */
  backTo?: string;
  /** Beside the title, such as a menu to switch to another record. */
  titleEnd?: ReactNode;
  /** Buttons on the right. */
  children?: ReactNode;
}

export const PageHeader = ({ title, description, eyebrow, count, backTo, titleEnd, children }: PageHeaderProps) => (
  <div className="page-head">
    <div className="page-head-text">
      <div className="flex items-start gap-3">
        {backTo && <LinkButton variant="secondary" shape="square" href={backTo} aria-label="Back to list" icon={<Icon.ArrowLeft size={16} />} />}
        <div className="grid min-w-0 gap-1">
          {eyebrow && <span className="t-small">{eyebrow}</span>}
          <div className="row">
            <h1 className="t-page">{title}</h1>
            {count !== undefined && <span className="badge tone-mute">{count}</span>}
            {titleEnd}
          </div>
          <p className="t-sub">{description}</p>
        </div>
      </div>
    </div>
    {children && <div className="row">{children}</div>}
  </div>
);
