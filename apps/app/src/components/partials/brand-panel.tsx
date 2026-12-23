/** The picture beside the sign-in forms: a page from a handbook, with the sentence that answers the question highlighted. */
export const BrandPanel = () => (
  <aside className="auth-art" aria-hidden="true">
    <div className="auth-sheet" />
    <div className="auth-sheet" />
    <div className="auth-sheet">
      <p className="auth-sheet-file">Employee handbook · Page 12</p>
      <p className="auth-sheet-text">
        Time off. <span className="hl hl-sweep">Every new hire receives 25 days of paid time off per year, accrued monthly</span>, and may carry over to 5 unused days.
      </p>
      <div className="pg-lines">
        <i className="paper-bar" style={{ width: "96%" }} />
        <i className="paper-bar" />
        <i className="paper-bar" style={{ width: "62%" }} />
      </div>
    </div>
    <p className="auth-tagline">Ask your documents. Check every answer.</p>
  </aside>
);
