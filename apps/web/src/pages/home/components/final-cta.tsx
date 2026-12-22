import { ButtonLink } from "@/components/shared/button-link";

import { APP_LINKS } from "@/constant/site-data";

export const FinalCta = () => (
  <section className="final" aria-labelledby="final-title">
    <h2 id="final-title" className="final-title">
      Try it on a document you know.
    </h2>
    <p className="lead">The demo opens a private sandbox with sample files. No sign-up, no card.</p>
    <div className="hero-actions">
      <ButtonLink href={APP_LINKS.demo}>Try the demo</ButtonLink>
      <ButtonLink href={APP_LINKS.register} variant="outline">
        Create an account
      </ButtonLink>
    </div>
  </section>
);
