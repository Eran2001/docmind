import * as Icon from "@/components/icons";

import { BRAND_EXAMPLE, BRAND_POINTS, BRAND_QUOTE } from "@/constant/brand-panel-data";

const POINT_ICONS = {
  BookOpenText: Icon.BookOpenText,
  Quote: Icon.Quote,
  ShieldCheck: Icon.ShieldCheck,
};

/** The picture beside the sign-in forms: a question, and an answer that points to its page. */
export const BrandPanel = () => (
  <aside className="brand-panel" aria-hidden="true">
    <h2 className="brand-quote">
      {BRAND_QUOTE.before} <mark>{BRAND_QUOTE.mark}</mark>
    </h2>
    <div className="brand-card">
      <div className="brand-card-ask">
        <Icon.MessageSquare size={16} />
        <span>{BRAND_EXAMPLE.question}</span>
      </div>
      <p className="brand-card-answer">
        {BRAND_EXAMPLE.answerBefore}
        <span className="brand-cite">{BRAND_EXAMPLE.marker}</span>
      </p>
      <div className="brand-source">
        <Icon.FileText size={14} />
        <span>{BRAND_EXAMPLE.source}</span>
      </div>
    </div>
    <ul className="brand-points">
      {BRAND_POINTS.map((point) => {
        const PointIcon = POINT_ICONS[point.icon];
        return (
          <li key={point.text}>
            <PointIcon size={16} />
            {point.text}
          </li>
        );
      })}
    </ul>
  </aside>
);
