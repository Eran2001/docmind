import { ButtonLink } from "@/components/shared/button-link";
import { Logo } from "@/components/shared/logo";

import { APP_LINKS, NAV_LINKS } from "@/constant/site-data";

/** Sits on the blue top of the page. On a phone only the mark and the demo button stay. */
export const SiteNav = () => (
  <nav className="nav" aria-label="Main">
    <Logo href="#top" className="nav-brand" />
    {NAV_LINKS.map((link) => (
      <a key={link.href} className="nav-link" href={link.href}>
        {link.label}
      </a>
    ))}
    <a className="nav-link" href={APP_LINKS.login}>
      Sign in
    </a>
    <ButtonLink href={APP_LINKS.demo} tone="white" small>
      Try the demo
    </ButtonLink>
  </nav>
);
