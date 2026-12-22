import { Eyebrow } from "@/components/shared/eyebrow";

import { ARCH_LEAD } from "@/constant/architecture-data";
import { DETAILS } from "@/constant/stack-data";

import { ArchitectureDiagram } from "./architecture-diagram";
import { FlowPaths } from "./flow-paths";

export const Stack = () => (
  <section id="stack" className="section" aria-labelledby="stack-title">
    <Eyebrow>How it's built</Eyebrow>
    <h2 id="stack-title" className="section-title">
      Three services. <em>Two paths.</em>
    </h2>
    <p className="section-lead">{ARCH_LEAD}</p>
    <ArchitectureDiagram />
    <FlowPaths />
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
