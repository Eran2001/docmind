import { useState } from "react";
import { Button } from "@/components/ui/button";

import type { EvalQuestion } from "@/types";

import * as Icon from "@/components/icons";
import { RowMenu } from "@/components/shared/row-menu";
import { Notification } from "@/components/ui/custom-toast";

import { getErrorMessage } from "@/lib/api/errors";
import { useDemo } from "@/queries/auth-queries";
import { useDeleteEvalQuestion } from "@/queries/evals-queries";

import { AddQuestionForm } from "./add-question-form";

interface QuestionsTabProps {
  setId: string;
  collectionId: string;
  questions: EvalQuestion[];
}

export const QuestionsTab = ({ setId, collectionId, questions }: QuestionsTabProps) => {
  const [isAdding, setAdding] = useState(false);
  const remove = useDeleteEvalQuestion(setId);
  // Demo visitors can read the sample questions, not change them.
  const canChange = useDemo() === null;

  const handleDelete = (question: EvalQuestion) =>
    remove.mutate(question.id, {
      onSuccess: () => Notification.success("Question deleted. It will be left out of future runs."),
      onError: (error) => Notification.error(getErrorMessage(error)),
    });

  return (
    <div className="grid gap-3">
      <div className="row justify-between">
        <span className="t-note">Each question is answered from the documents, then graded by the judge against the expected answer.</span>
        {!isAdding && canChange && (
          <Button variant="secondary" icon={<Icon.Plus size={16} />} onClick={() => setAdding(true)}>
            Add question
          </Button>
        )}
      </div>
      {isAdding && <AddQuestionForm setId={setId} collectionId={collectionId} onDone={() => setAdding(false)} />}

      <section className="panel panel-column">
        <div className="table-scroll" data-lenis-prevent-horizontal>
          <table className="data-table data-table-grid">
            <thead>
              <tr>
                <th>Question</th>
                <th>Expected answer</th>
                <th>Expected document</th>
                <th className="cell-end">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {questions.map((question) => (
                <tr key={question.id}>
                  <td className="cell-wrap fw-medium">{question.question}</td>
                  <td data-label="Expected answer" className="cell-wrap">
                    <span className="line-clamp-2">{question.expectedAnswer}</span>
                  </td>
                  <td data-label="Expected document" className="t-code t-sub">
                    {question.expectedDocumentTitle ?? "—"}
                  </td>
                  <td className="cell-end">
                    {canChange && (
                      <RowMenu
                        name={question.question}
                        actions={[{ label: "Delete", icon: Icon.Trash2, danger: true, onSelect: () => handleDelete(question) }]}
                      />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {questions.length === 0 && <p className="t-sub py-10 text-center">No questions yet. Add one to run your first eval.</p>}
        </div>
      </section>
    </div>
  );
};
