import { SiteNav } from "@/components/partials/site-nav";
import { ButtonLink } from "@/components/shared/button-link";

import { APP_LINKS } from "@/constant/site-data";

import { HeroScene } from "./hero-scene";

export const Hero = () => (
  <header className="hero" id="top">
    <div className="wrap">
      <SiteNav />
      <p className="hero-kicker">Chat with your own documents</p>
      <h1 className="hero-title">
        <span>Ask your documents.</span>
        <span>
          <i className="hl hl-big">Check every answer.</i>
        </span>
      </h1>
      <div className="hero-grid">
        <div className="hero-text">
          <p className="hero-lede">
            Upload handbooks, contracts and papers, then ask in plain language. DocMind answers only from your files and cites the page and passage behind every
            claim. If the answer isn't there, it says so.
          </p>
          <div className="hero-actions">
            <ButtonLink href={APP_LINKS.demo} tone="white">
              Try the demo
            </ButtonLink>
            <ButtonLink href={APP_LINKS.register} tone="outline">
              Create an account
            </ButtonLink>
          </div>
          <p className="hero-note">For handbooks, contracts, product manuals and research papers</p>
        </div>
        <HeroScene />
      </div>
    </div>
  </header>
);
