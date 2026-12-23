import { Words } from "@/lib/words";

export const Statement = () => (
  <section className="statement">
    <div className="wrap">
      <h2>
        <Words text="Keyword search misses it. A chatbot makes it up." />
        <span className="hl hl-big">
          <Words text="DocMind shows you where it came from." />
        </span>
      </h2>
      <div className="two statement-cols">
        <p>You search “parental leave”. The handbook says “time off after a birth or adoption”. Zero results.</p>
        <p>A general chatbot has never read your files. It answers fluently anyway, with no page to check it against.</p>
      </div>
    </div>
  </section>
);
