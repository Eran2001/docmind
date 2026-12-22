import { ButtonLink } from "@/components/shared/button-link";
import { Logo } from "@/components/shared/logo";

import { SITE } from "@/constant/site-data";

const NotFound = () => (
  <main className="missing">
    <Logo href="/" />
    <h1 className="missing-title">Page not found</h1>
    <p className="lead">The address may be wrong, or the page may have moved.</p>
    <ButtonLink href="/">Go to the home page</ButtonLink>
    <p className="footer-copy">{SITE.copyright}</p>
  </main>
);

export default NotFound;
