import { SiteNav } from "./site-nav";

/** The bar that stays at the top while the page moves. It is see-through; the script sets `data-tone` to match the section under it. */
export const Topbar = () => (
  <div className="topbar" data-tone="hero">
    <div className="topbar-in">
      <SiteNav />
    </div>
  </div>
);
