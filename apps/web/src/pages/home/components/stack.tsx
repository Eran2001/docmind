import { Eyebrow } from "@/components/shared/eyebrow";

import { DETAILS, STACK, STACK_NOTE } from "@/constant/stack-data";

export const Stack = () => (
  <section id="stack" className="section" aria-labelledby="stack-title">
    <Eyebrow>Built with</Eyebrow>
    <h2 id="stack-title" className="section-title">
      Three services, one job each
    </h2>
    <ol className="stack">
      {STACK.map((node) => (
        <li key={node.name} className="stack-node">
          <b>{node.name}</b>
          <span>{node.role}</span>
          <small>{node.tech}</small>
        </li>
      ))}
    </ol>
    <p className="section-lead">{STACK_NOTE}</p>
    <div className="details">
      {DETAILS.map((detail) => (
        <article key={detail.title}>
          <h3>{detail.title}</h3>
          <p>{detail.text}</p>
        </article>
      ))}
    </div>
  </section>
);
