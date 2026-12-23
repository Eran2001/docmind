interface LogoProps {
  href: string;
  /** `light` is a white tile for the blue top of the page, `brand` the blue tile for the dark footer. */
  tone?: "light" | "brand";
  className?: string;
}

/** The mark: a page with its cited line highlighted. */
export const Logo = ({ href, tone = "light", className = "" }: LogoProps) => (
  <a href={href} className={`brand ${className}`}>
    <svg aria-hidden="true" width="34" height="34" viewBox="0 0 34 34" className="brand-mark">
      <rect width="34" height="34" rx="9" fill={tone === "light" ? "#fff" : "#3a36d8"} />
      <path d="M9 7h11l5 5v15H9z" fill={tone === "light" ? "#3a36d8" : "#fff"} />
      <rect x="6" y="15.5" width="17" height="5.5" rx="1.6" fill="#ffe14d" />
    </svg>
    DocMind
  </a>
);
