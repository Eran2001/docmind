export const Search = () => (
  <section className="section section-flush" id="search">
    <div className="wrap">
      <p className="eyebrow">Search</p>
      <div className="two two-end search-head">
        <h2>
          It searches by meaning <span className="blue">and</span> by keyword
        </h2>
        <p className="lead">
          Each question is searched both ways, and the two lists are merged. So the passage turns up whether you remembered its words or not.
        </p>
      </div>
      <div className="two">
        <div className="srch srch-meaning">
          <h3>By meaning</h3>
          <p className="srch-ask">
            You ask: <b>“parental leave”</b>
          </p>
          <svg aria-hidden="true" width="120" height="74" viewBox="0 0 120 74" className="srch-curve srch-curve-yellow">
            <path d="M2 4 C2 58 96 14 96 70" />
          </svg>
          <p className="srch-passage">
            <span className="hl">…time off after a birth or adoption…</span>
          </p>
          <p className="srch-source">Employee handbook · page 14</p>
          <p className="srch-note">Finds the passage even when it uses different words.</p>
        </div>
        <div className="srch srch-keyword">
          <h3>By keyword</h3>
          <p className="srch-ask">
            You ask: <b>“Form W-4”</b>
          </p>
          <svg aria-hidden="true" width="120" height="74" viewBox="0 0 120 74" className="srch-curve srch-curve-blue">
            <path d="M96 4 L96 70" />
          </svg>
          <p className="srch-passage">
            …complete <span className="hl">Form W-4</span> before your first payday…
          </p>
          <p className="srch-source">Onboarding guide · page 3</p>
          <p className="srch-note">Finds exact names, codes and figures that meaning alone can miss.</p>
        </div>
      </div>
    </div>
  </section>
);
