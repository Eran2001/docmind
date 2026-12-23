import { BUILD_PATHS, type BuildPath } from "@/constant/architecture-data";

interface BuildPathsProps {
  path: BuildPath;
  onPick: (path: BuildPath) => void;
}

/** The two journeys through the diagram. Picking one lights its parts above. */
export const BuildPaths = ({ path, onPick }: BuildPathsProps) => (
  <div>
    {BUILD_PATHS.map((item) => (
      <button key={item.key} type="button" className="path" aria-pressed={item.key === path} onClick={() => onPick(item.key)}>
        <span className="path-head">
          <b>{item.title}</b>
          <span>{item.summary}</span>
        </span>
        <span className="path-steps">
          {item.steps.map((step) => (
            <span key={step.label} className={step.isCitation ? "pill pill-mark" : "pill"}>
              {step.label}
            </span>
          ))}
        </span>
      </button>
    ))}
  </div>
);
