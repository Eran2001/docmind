import { Link } from "@tanstack/react-router";
import { useSidebar } from "@cloudflare/kumo";

import { DocMindLogo } from "@/components/shared/docmind-logo";

import { routes } from "@/config/routes";

/** The spot above the sidebar: the logo with the name when open, the logo alone when collapsed. */
export const LogoCell = () => {
  const { open } = useSidebar();

  return (
    <Link to={routes.collections} aria-label="DocMind collections" className={open ? "logo-cell logo-cell-open" : "logo-cell"}>
      <DocMindLogo />
      <span className="logo-cell-text">DocMind</span>
    </Link>
  );
};
