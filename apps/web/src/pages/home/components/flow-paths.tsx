import { FLOW_PATHS } from "@/constant/architecture-data";

export const FlowPaths = () => (
  <div className="flows">
    {FLOW_PATHS.map((path) => (
      <section key={path.id} className="flow" aria-labelledby={`flow-${path.id}`}>
        <header className="flow-head">
          <h3 id={`flow-${path.id}`} className="flow-label">
            {path.label}
          </h3>
          <p className="flow-text">{path.text}</p>
        </header>
        <ol className="flow-steps">
          {path.steps.map((step) => (
            <li key={step}>
              <span className={step === path.marked ? "flow-chip flow-chip-mark" : "flow-chip"}>{step}</span>
            </li>
          ))}
        </ol>
      </section>
    ))}
  </div>
);
