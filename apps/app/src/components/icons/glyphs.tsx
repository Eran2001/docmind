import type { SVGProps } from "react";

export interface GlyphProps extends Omit<SVGProps<SVGSVGElement>, "width" | "height"> {
  size?: number;
}

/* The product's own icons, drawn once: a 24 grid, 2 stroke, round ends. They replace the lookalikes in the icon
   library wherever the design draws its own. */
const glyph = (paths: string[], name: string, extra?: (props: GlyphProps) => SVGProps<SVGSVGElement>) => {
  const Glyph = ({ size = 20, className, ...rest }: GlyphProps) => (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={{ flex: "none" }}
      {...rest}
      {...extra?.(rest)}
    >
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
  Glyph.displayName = name;
  return Glyph;
};

export const Folder = glyph(["M3 6h7l2 3h9v10H3z"], "Folder");
export const Library = Folder;
export const MessageSquare = glyph(["M4 5h16v11H11l-4 4v-4H4z"], "MessageSquare");
export const FlaskConical = glyph(["M5 12.5l4 4L19 6.5", "M4 20h16"], "Evals");
export const ChartLine = glyph(["M5 20v-7M12 20V5M19 20v-10"], "Usage");
export const Plus = glyph(["M12 5v14M5 12h14"], "Plus");
export const Upload = glyph(["M12 16V5M7 10l5-5 5 5M5 19h14"], "Upload");
export const Check = glyph(["M5 12.5l4.5 4.5L19 7.5"], "Check");
export const ChevronRight = glyph(["M9 6l6 6-6 6"], "ChevronRight");
export const X = glyph(["M6 6l12 12M18 6L6 18"], "X");
export const FileText = glyph(["M6 3h8l4 4v14H6z", "M14 3v4h4M9 12h6M9 16h6"], "FileText");
export const TriangleAlert = glyph(["M12 4l9 16H3z", "M12 10v4M12 17v.2"], "TriangleAlert");
export const ArrowUp = glyph(["M12 19V5M6 11l6-6 6 6"], "ArrowUp");
export const ThumbsUp = glyph(["M4 11h4v9H4zM8 11l4-7c2 0 3 1.2 2.6 3L14 10h5.5l-1.6 8.4A2 2 0 0 1 16 20H8"], "ThumbsUp");
export const ThumbsDown = glyph(["M4 11h4v9H4zM8 11l4-7c2 0 3 1.2 2.6 3L14 10h5.5l-1.6 8.4A2 2 0 0 1 16 20H8"], "ThumbsDown", () => ({ style: { flex: "none", transform: "rotate(180deg)" } }));

export const Settings = ({ size = 20, className, ...rest }: GlyphProps) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} style={{ flex: "none" }} {...rest}>
    <path d="M4 8h9M19 8h1M4 16h1M11 16h9" />
    <circle cx="16" cy="8" r="2.6" />
    <circle cx="8" cy="16" r="2.6" />
  </svg>
);

/** The theme switch: a disc, half filled. */
export const Contrast = ({ size = 20, className, ...rest }: GlyphProps) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} style={{ flex: "none" }} {...rest}>
    <circle cx="12" cy="12" r="8" />
    <path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" />
  </svg>
);
