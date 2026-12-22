import { Eyebrow } from "@/components/shared/eyebrow";

import { FAQ } from "@/constant/faq-data";

export const Faq = () => (
  <section id="faq" className="section section-narrow" aria-labelledby="faq-title">
    <Eyebrow>FAQ</Eyebrow>
    <h2 id="faq-title" className="section-title">
      Questions people ask first
    </h2>
    <div className="faq">
      {FAQ.map((item) => (
        <details key={item.question}>
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  </section>
);
