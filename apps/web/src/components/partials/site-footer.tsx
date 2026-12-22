import { Logo } from "@/components/shared/logo";

import { APP_LINKS, NAV_LINKS, SITE } from "@/constant/site-data";

export const SiteFooter = () => (
  <footer className="site-footer">
    <div className="footer-inner">
      <div className="footer-brand">
        <Logo href="/" />
        <p>Ask your documents. Check every answer.</p>
      </div>
      <nav aria-label="Footer" className="footer-links">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
        <a href={APP_LINKS.login}>Sign in</a>
        <a href={APP_LINKS.register}>Create an account</a>
      </nav>
    </div>
    <p className="footer-copy">{SITE.copyright}</p>
  </footer>
);
