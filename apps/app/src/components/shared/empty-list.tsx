import type { ReactNode } from "react";

import { StatePanel } from "@/components/shared/state-panel";

interface EmptyListProps {
  title: string;
  description: string;
  icon: ReactNode;
  children?: ReactNode;
}

/** A card that holds the empty state, so it reads like the lists around it. */
export const EmptyList = ({ title, description, icon, children }: EmptyListProps) => (
  <section className="panel">
    <StatePanel title={title} description={description} icon={icon}>
      {children}
    </StatePanel>
  </section>
);
