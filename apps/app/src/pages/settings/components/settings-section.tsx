import type { ReactNode } from "react";

interface SettingsSectionProps {
  title: string;
  description?: string;
  children: ReactNode;
}

/** A panel with its title, a quiet line under it if needed, and the form. */
export const SettingsSection = ({ title, description, children }: SettingsSectionProps) => (
  <section className="pn set-panel">
    <h2>{title}</h2>
    {description && <p className="t-sub set-note">{description}</p>}
    {children}
  </section>
);
