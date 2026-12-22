import type { ReactNode } from "react";

interface ButtonLinkProps {
  href: string;
  /** `solid` is the main action on a screen, `outline` the second. */
  variant?: "solid" | "outline" | "ghost";
  children: ReactNode;
}

export const ButtonLink = ({ href, variant = "solid", children }: ButtonLinkProps) => (
  <a href={href} className={`button button-${variant}`}>
    {children}
  </a>
);
