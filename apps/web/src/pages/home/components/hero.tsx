import { ButtonLink } from "@/components/shared/button-link";
import { Eyebrow } from "@/components/shared/eyebrow";

import { HERO } from "@/constant/hero-data";
import { APP_LINKS } from "@/constant/site-data";

import { ProductWindow } from "./product-window";

export const Hero = () => (
  <section className="hero" aria-labelledby="hero-title">
    <div className="hero-copy">
      <Eyebrow>{HERO.eyebrow}</Eyebrow>
      <h1 id="hero-title" className="hero-title">
        Ask your documents. <mark className="mark">Check every answer.</mark>
      </h1>
      <p className="lead">{HERO.lead}</p>
      <div className="hero-actions">
        <ButtonLink href={APP_LINKS.demo}>Try the demo</ButtonLink>
        <ButtonLink href={APP_LINKS.register} variant="outline">
          Create an account
        </ButtonLink>
      </div>
      <p className="hero-note">{HERO.note}</p>
    </div>
    <ProductWindow />
  </section>
);
