import { useState } from "react";

import type { EvalRunDetail } from "@/types";

import * as Icon from "@/components/icons";
import { Tabs } from "@/components/ui/tabs";

import { isPassing } from "@/constant/eval-pass-mark";

type Result = EvalRunDetail["results"][number];
type Filter = "all" | "failed";

const ResultRow = ({ result, isOpen, onToggle }: { result: Result; isOpen: boolean; onToggle: () => void }) => {
  const passed = isPassing(result.correctness);

  return (
    <div className="result">
      <button type="button" className="result-head" aria-expanded={isOpen} onClick={onToggle}>
        <span className="result-q">{result.question}</span>
        <span className={passed ? "status status-ok" : "status status-bad"}>
          {passed ? <Icon.Check size={17} /> : <Icon.X size={17} />}
          {passed ? "Pass" : "Fail"}
        </span>
        <Icon.ChevronRight size={18} className={isOpen ? "result-chev result-chev-open" : "result-chev"} />
      </button>
      {isOpen && (
        <dl className="result-body">
          <dt>Expected</dt>
          <dd>{result.expectedAnswer}</dd>
          <dt>Generated</dt>
          <dd>{result.generatedAnswer}</dd>
          {result.judgeReasoning && (
            <>
              <dt>Judge</dt>
              <dd className="t-sub">{result.judgeReasoning}</dd>
            </>
          )}
          <dt>Scores</dt>
          <dd className="t-sub">
            Correctness {result.correctness.toFixed(2)} · Faithfulness {result.faithfulness.toFixed(2)} · {result.retrievalHit ? "Expected document retrieved" : "Expected document missed"}
          </dd>
        </dl>
      )}
    </div>
  );
};

export const ResultsList = ({ run }: { run: EvalRunDetail }) => {
  const [filter, setFilter] = useState<Filter>("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const failed = run.results.filter((result) => !isPassing(result.correctness));
  const visible = filter === "all" ? run.results : failed;

  return (
    <section className="pn results">
      <div className="results-head">
        <h2>Results</h2>
        <Tabs
          label="Filter results"
          value={filter}
          onValueChange={(next) => setFilter(next as Filter)}
          tabs={[
            { value: "all", label: `All ${run.results.length}` },
            { value: "failed", label: `Failed ${failed.length}` },
          ]}
        />
      </div>
      {visible.map((result) => (
        <ResultRow key={result.questionId} result={result} isOpen={openId === result.questionId} onToggle={() => setOpenId(openId === result.questionId ? null : result.questionId)} />
      ))}
      {visible.length === 0 && <p className="t-sub results-none">Nothing failed in this run.</p>}
    </section>
  );
};
