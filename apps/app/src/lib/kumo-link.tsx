import { forwardRef, type AnchorHTMLAttributes } from "react";
import { Link } from "@tanstack/react-router";

type KumoRouterLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to?: string };

/** Lets Kumo's link buttons move through the router without reloading the page. */
export const KumoRouterLink = forwardRef<HTMLAnchorElement, KumoRouterLinkProps>(({ href, to, ...props }, ref) => {
  const target = to ?? href ?? "";
  if (!target.startsWith("/")) return <a ref={ref} href={target} {...props} />;
  return <Link ref={ref} to={target} {...props} />;
});

KumoRouterLink.displayName = "KumoRouterLink";
