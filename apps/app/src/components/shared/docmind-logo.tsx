import symbol from "@/assets/brand/docmind-symbol.svg";

/** The DocMind mark: a page with its cited line highlighted. */
export const DocMindLogo = ({ size = 28 }: { size?: number }) => <img src={symbol} alt="DocMind" width={size} height={size} className="logo-mark" />;
