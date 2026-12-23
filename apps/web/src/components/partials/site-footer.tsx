import { Logo } from "@/components/shared/logo";

import { APP_LINKS, NAV_LINKS, SITE } from "@/constant/site-data";

export const SiteFooter = () => (
  <footer className="foot">
    <div className="wrap">
      <div className="foot-row">
        <div>
          <Logo href="#top" tone="brand" />
          <p className="foot-line">Ask your documents. Check every answer.</p>
        </div>
        <nav aria-label="Footer" className="foot-nav">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a href={APP_LINKS.login}>Sign in</a>
          <a href={APP_LINKS.register}>Create an account</a>
        </nav>
      </div>
      <p className="foot-line foot-copy">{SITE.copyright}</p>
    </div>
  </footer>
);
