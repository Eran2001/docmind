import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

import * as Icon from "@/components/icons";

interface StatePanelProps {
  title: string;
  description: string;
  /** A picture above the title. */
  icon?: ReactNode;
  /** The way forward, such as a button. */
  children?: ReactNode;
}

/** What a list shows when there is nothing to show. */
export const StatePanel = ({ title, description, icon, children }: StatePanelProps) => (
  <div className="state">
    {icon && (
      <span className="state-icon" aria-hidden="true">
        {icon}
      </span>
    )}
    <h3 className="t-section">{title}</h3>
    <p className="state-text">{description}</p>
    {children}
  </div>
);

interface LoadErrorProps {
  title: string;
  onRetry: () => void;
}

/** For a list whose records could not be fetched. */
export const LoadError = ({ title, onRetry }: LoadErrorProps) => (
  <div role="alert">
    <StatePanel title={title} description="Something went wrong. Please try again." icon={<Icon.TriangleAlert size={20} className="t-danger" />}>
      <Button variant="secondary" onClick={onRetry}>
        Try again
      </Button>
    </StatePanel>
  </div>
);
