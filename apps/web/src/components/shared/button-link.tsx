import type { ReactNode } from "react";

interface ButtonLinkProps {
  href: string;
  /** White and outline are for the blue top, ink and ink outline for the yellow band. */
  tone: "white" | "outline" | "ink" | "ink-outline";
  small?: boolean;
  children: ReactNode;
}

export const ButtonLink = ({ href, tone, small = false, children }: ButtonLinkProps) => (
  <a href={href} className={small ? `btn btn-${tone} btn-small` : `btn btn-${tone}`}>
    {children}
  </a>
);
