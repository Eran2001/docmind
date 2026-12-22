import { Eyebrow } from "@/components/shared/eyebrow";

import { SEARCH_CASES } from "@/constant/how-data";

export const HybridSearch = () => (
  <section id="search" className="section" aria-labelledby="search-title">
    <Eyebrow>Search</Eyebrow>
    <h2 id="search-title" className="section-title">
      It searches by meaning <em>and</em> by keyword
    </h2>
    <p className="section-lead">
      Each question is searched both ways, and the two lists are merged. So the passage turns up whether you remembered its words or not.
    </p>
    <div className="cases">
      {SEARCH_CASES.map((item) => (
        <article key={item.kind} className="case">
          <span className="case-kind">{item.kind}</span>
          <p className="case-query">
            You ask: <q>{item.query}</q>
          </p>
          <p className="passage">
            <mark className="mark">{item.found}</mark>
          </p>
          <p className="case-from">{item.from}</p>
          <p className="case-text">{item.text}</p>
        </article>
      ))}
    </div>
  </section>
);
