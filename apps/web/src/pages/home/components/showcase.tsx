import { ButtonLink } from "@/components/shared/button-link";

import { APP_LINKS } from "@/constant/site-data";

import { HeroScene } from "./hero-scene";

/** The point of the product, big: a question, its answer, and the page the answer came from. */
export const Showcase = () => (
  <section className="showcase" id="answer">
    <div className="wrap">
      <h2 className="showcase-title">
        The answer, and <i className="hl hl-big">the page behind it.</i>
      </h2>
      <div className="showcase-grid">
        <div className="showcase-text">
          <p className="showcase-lede">
            Upload handbooks, contracts and papers, then ask in plain language. DocMind answers only from your files and cites the page and passage behind every
            claim. If the answer isn't there, it says so.
          </p>
          <div className="showcase-actions">
            <ButtonLink href={APP_LINKS.demo} tone="white">
              Try the demo
            </ButtonLink>
            <ButtonLink href={APP_LINKS.register} tone="outline">
              Create an account
            </ButtonLink>
          </div>
          <p className="showcase-note">For handbooks, contracts, product manuals and research papers</p>
        </div>
        <HeroScene />
      </div>
    </div>
  </section>
);
