import { ButtonLink } from "@/components/shared/button-link";
import { Logo } from "@/components/shared/logo";

import { APP_LINKS, NAV_LINKS } from "@/constant/site-data";

export const SiteHeader = () => (
  <header className="site-header">
    <div className="header-inner">
      <Logo href="/" />
      <nav aria-label="Sections" className="header-nav">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <a href={APP_LINKS.login} className="header-signin">
          Sign in
        </a>
        <ButtonLink href={APP_LINKS.demo}>Try the demo</ButtonLink>
      </div>
    </div>
  </header>
);
