import { HeroFloat } from "./hero-float";

export const Hero = () => (
  <header className="hero" id="top">
    <div className="wrap">
      <div className="hero-bar" aria-hidden="true" />
      <p className="hero-kicker">Chat with your own documents</p>
      <h1 className="hero-title">
        <span>Ask your documents.</span>
        <span>
          <i className="hl hl-big">Check every answer.</i>
        </span>
      </h1>
      <HeroFloat />
    </div>
    <div className="hero-dim" aria-hidden="true" />
  </header>
);
