import { ButtonLink } from "@/components/shared/button-link";
import { Logo } from "@/components/shared/logo";

import { SITE } from "@/constant/site-data";

const NotFound = () => (
  <div className="site">
    <main className="missing">
      <Logo href="/" tone="brand" />
      <h1>Page not found</h1>
      <p className="lead">The address may be wrong, or the page may have moved.</p>
      <ButtonLink href="/" tone="ink">
        Go to the home page
      </ButtonLink>
      <p className="missing-copy">{SITE.copyright}</p>
    </main>
  </div>
);

export default NotFound;
