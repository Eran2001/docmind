import docmindSymbol from "@/assets/brand/docmind-symbol.svg";
import { SITE } from "@/constant/site-data";

interface LogoProps {
  href: string;
  className?: string;
}

export const Logo = ({ href, className = "" }: LogoProps) => (
  <a href={href} className={`brand ${className}`}>
    <img src={docmindSymbol} alt="" width={30} height={30} className="brand-logo" />
    <span className="brand-name">{SITE.name}</span>
  </a>
);
