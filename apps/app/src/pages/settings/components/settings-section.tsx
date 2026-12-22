import type { ReactNode } from "react";

interface SettingsSectionProps {
  title: string;
  description: string;
  danger?: boolean;
  children: ReactNode;
}

/** Title and description on top, the form below. */
export const SettingsSection = ({ title, description, danger = false, children }: SettingsSectionProps) => (
  <section className="panel panel-pad grid content-start gap-4">
    <div className="grid gap-1">
      <h2 className={danger ? "t-section t-danger" : "t-section"}>{title}</h2>
      <p className="t-note">{description}</p>
    </div>
    {children}
  </section>
);
