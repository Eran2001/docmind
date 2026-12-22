import { Button } from "@cloudflare/kumo";

import type { EvalRunDetail } from "@/types";

import * as Icon from "@/components/icons";
import { EmptyList } from "@/components/shared/empty-list";

import { ResultsTable } from "./results-table";

interface ResultsTabProps {
  hasRuns: boolean;
  run: EvalRunDetail | undefined;
  isRunLoading: boolean;
  isRunning: boolean;
  onRun: () => void;
}

export const ResultsTab = ({ hasRuns, run, isRunLoading, isRunning, onRun }: ResultsTabProps) => {
  if (!hasRuns) {
    return (
      <EmptyList
        title="No runs yet"
        description="Add questions, then run the eval to score correctness, faithfulness and retrieval."
        icon={<Icon.FlaskConical size={20} />}
      >
        <Button variant="primary" icon={<Icon.Zap size={16} />} loading={isRunning} onClick={onRun}>
          Run eval
        </Button>
      </EmptyList>
    );
  }
  if (isRunLoading || !run) return <p className="t-sub py-10 text-center">Loading the results…</p>;
  if (run.status === "queued" || run.status === "running") {
    return (
      <section className="panel">
        <div className="state">
          <span className="state-icon">
            <Icon.LoaderCircle size={20} className="animate-spin" />
          </span>
          <h3 className="t-section">
            Grading questions… {run.progress.done}/{run.progress.total}
          </h3>
          <p className="state-text">Each answer is written from your documents, then graded by the judge.</p>
        </div>
      </section>
    );
  }
  if (run.status === "failed") {
    return (
      <EmptyList title="This run failed" description="Start a new run to try again." icon={<Icon.TriangleAlert size={20} className="t-danger" />}>
        <Button variant="primary" loading={isRunning} onClick={onRun}>
          Run eval
        </Button>
      </EmptyList>
    );
  }
  return <ResultsTable run={run} />;
};
