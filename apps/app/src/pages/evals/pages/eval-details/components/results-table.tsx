import { Fragment, useState } from "react";

import type { EvalRunDetail } from "@/types";

import * as Icon from "@/components/icons";

type Result = EvalRunDetail["results"][number];

const scoreTone = (value: number) => (value < 0.5 ? "t-danger" : value < 0.8 ? "t-warning" : "");

const ResultDetail = ({ result }: { result: Result }) => (
  <div className="grid gap-3.5">
    <div className="form-grid form-grid-two">
      <div>
        <div className="t-small pb-1">Expected answer</div>
        <p>{result.expectedAnswer}</p>
        {result.expectedDocumentTitle && (
          <p className="row t-small pt-2">
            <Icon.FileText size={13} aria-hidden />
            <span className="t-code">{result.expectedDocumentTitle}</span>
          </p>
        )}
      </div>
      <div>
        <div className="t-small pb-1">Generated answer</div>
        <p>{result.generatedAnswer}</p>
      </div>
    </div>
    {result.judgeReasoning && (
      <div className="note-box tone-mute">
        <div className="t-small row pb-1">
          <Icon.Sparkles size={13} aria-hidden />
          Judge reasoning
        </div>
        <p className="t-note">{result.judgeReasoning}</p>
      </div>
    )}
  </div>
);

interface ResultsTableProps {
  run: EvalRunDetail;
}

export const ResultsTable = ({ run }: ResultsTableProps) => {
  const [open, setOpen] = useState<Set<string>>(new Set());

  const handleToggle = (id: string) =>
    setOpen((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <section className="panel panel-column">
      <div className="table-scroll" data-lenis-prevent-horizontal>
        <table className="data-table">
          <thead>
            <tr>
              <th className="w-10" />
              <th>Question</th>
              <th>Generated answer</th>
              <th className="cell-number">Correctness</th>
              <th className="cell-number">Faithfulness</th>
              <th>Retrieval</th>
            </tr>
          </thead>
          <tbody>
            {run.results.map((result) => {
              const isOpen = open.has(result.questionId);
              return (
                <Fragment key={result.questionId}>
                  <tr className="row-click align-top" aria-expanded={isOpen} onClick={() => handleToggle(result.questionId)}>
                    <td>
                      <Icon.ChevronRight size={16} className={isOpen ? "t-sub rotate-90" : "t-sub"} aria-hidden />
                    </td>
                    <td className="cell-wrap fw-medium">{result.question}</td>
                    <td className="cell-wrap">
                      <span className="line-clamp-2">{result.generatedAnswer}</span>
                    </td>
                    <td className={`cell-number t-code ${scoreTone(result.correctness)}`}>{result.correctness.toFixed(2)}</td>
                    <td className={`cell-number t-code ${scoreTone(result.faithfulness)}`}>{result.faithfulness.toFixed(2)}</td>
                    <td>
                      <span
                        className={result.retrievalHit ? "badge badge-dot tone-ok" : "badge badge-dot tone-bad"}
                        aria-label={result.retrievalHit ? "Expected document retrieved" : "Expected document missed"}
                      >
                        {result.retrievalHit ? "Hit" : "Missed"}
                      </span>
                    </td>
                  </tr>
                  {isOpen && (
                    <tr>
                      <td />
                      <td colSpan={5} className="cell-wrap">
                        <ResultDetail result={result} />
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="panel-foot row justify-between">
        <span>
          Showing {run.results.length} of {run.results.length} questions
        </span>
        <span className="t-code">
          run #{run.number} · {run.results.length} questions{run.totalTokens ? ` · ${run.totalTokens.toLocaleString()} tokens` : ""}
        </span>
      </div>
    </section>
  );
};
