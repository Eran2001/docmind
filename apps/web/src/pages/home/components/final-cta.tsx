import { ButtonLink } from "@/components/shared/button-link";

import { APP_LINKS } from "@/constant/site-data";

export const FinalCta = () => (
  <section className="cta">
    <div className="wrap">
      <h2>Try it on a document you know.</h2>
      <div className="cta-row">
        <div className="cta-actions">
          <ButtonLink href={APP_LINKS.demo} tone="ink">
            Try the demo
          </ButtonLink>
          <ButtonLink href={APP_LINKS.register} tone="ink-outline">
            Create an account
          </ButtonLink>
        </div>
        <p>The demo opens a private sandbox with sample files. No sign-up, no card.</p>
      </div>
    </div>
  </section>
);
