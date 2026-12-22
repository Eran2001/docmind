import { Eyebrow } from "@/components/shared/eyebrow";

import { HOW_STEPS } from "@/constant/how-data";

export const HowItWorks = () => (
  <section id="how" className="section" aria-labelledby="how-title">
    <Eyebrow>How it works</Eyebrow>
    <h2 id="how-title" className="section-title">
      From a folder of files to an answer you can verify
    </h2>
    <ol className="steps">
      {HOW_STEPS.map((step) => (
        <li key={step.number} className="step">
          <span className="step-number">{step.number}</span>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </li>
      ))}
    </ol>
  </section>
);
