import { useState, type ReactNode } from "react";

import { PageLoadingContext } from "@/lib/page-loading";

interface PageShellProps {
  /** True while the page's records are still loading. The page then shows as its own placeholder. */
  isLoading: boolean;
  /** The page fills the screen, such as the chat. */
  fill?: boolean;
  /** A narrower column, like settings. */
  narrow?: boolean;
  children: ReactNode;
}

/* The placeholder is the real page: the same parts in the same places, with only the values
   shimmering. So nothing moves when they arrive. */
export const PageShell = ({ isLoading, fill = false, narrow = false, children }: PageShellProps) => {
  // A page that had to load has already made its entrance, so it does not make it twice.
  const [waited] = useState(isLoading);
  const className = [fill ? "app-main-fill" : "main", narrow && "main-narrow", isLoading && "skeleton-rows"].filter(Boolean).join(" ");

  return (
    <PageLoadingContext.Provider value={isLoading}>
      <main className={className} aria-busy={isLoading} data-waited={waited && !isLoading ? "" : undefined} inert={isLoading}>
        {children}
      </main>
    </PageLoadingContext.Provider>
  );
};

interface PageHeaderProps {
  title: string;
  /** One quiet line under the title. */
  description?: string;
  /** Beside the title, such as a menu to switch to another record. */
  titleEnd?: ReactNode;
  /** Controls on the right. */
  children?: ReactNode;
}

export const PageHeader = ({ title, description, titleEnd, children }: PageHeaderProps) => (
  <div className="top">
    <div className="top-title">
      <div className="row">
        <h1>{title}</h1>
        {titleEnd}
      </div>
      {description && <p className="t-sub">{description}</p>}
    </div>
    {children}
  </div>
);
