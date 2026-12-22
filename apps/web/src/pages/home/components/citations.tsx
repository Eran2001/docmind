import { Eyebrow } from "@/components/shared/eyebrow";

export const Citations = () => (
  <section className="section section-split" aria-labelledby="citations-title">
    <div>
      <Eyebrow>Citations</Eyebrow>
      <h2 id="citations-title" className="section-title">
        Every claim points to a page
      </h2>
      <p className="section-lead">
        Click a number in an answer and the passage opens beside it, with the part that supports the claim highlighted. You never have to take the model's word
        for it.
      </p>
    </div>
    <div className="honest">
      <p className="bubble bubble-user">What is the notice period for contractors?</p>
      <p className="bubble bubble-answer">I couldn't find that in your documents.</p>
      <p className="case-text">When the passages don't contain the answer, DocMind says so instead of guessing.</p>
    </div>
  </section>
);
