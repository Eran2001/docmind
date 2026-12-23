import { useState } from "react";

import { BUILD_FACTS, type BuildPath } from "@/constant/architecture-data";

import { ArchitectureDiagram } from "./architecture-diagram";
import { BuildPaths } from "./build-paths";

export const Built = () => {
  const [path, setPath] = useState<BuildPath>("ask");

  return (
    <section className="section section-night" id="built">
      <div className="wrap">
        <p className="eyebrow eyebrow-light">How it's built</p>
        <div className="two two-end built-head">
          <h2>
            Three services. <span className="lilac">Two paths.</span>
          </h2>
          <p className="lead lead-night">
            The browser only talks to the API. The API stores documents and queues the work. The AI service reads them, turns them into searchable vectors and writes
            each answer from the passages it is given.
          </p>
        </div>
        <ArchitectureDiagram path={path} />
        <BuildPaths path={path} onPick={setPath} />
        <div className="facts">
          {BUILD_FACTS.map((fact) => (
            <div key={fact.title}>
              <h3>{fact.title}</h3>
              <p>{fact.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
