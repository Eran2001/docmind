import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Select } from "@cloudflare/kumo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/field";

import type { RatedAnswer } from "@/types";

import { Notification } from "@/components/ui/custom-toast";

import { ANY_DOCUMENT } from "@/constant/evals-data";
import { createEvalQuestionSchema, type CreateEvalQuestionInput } from "@/schemas";
import { getErrorMessage } from "@/lib/api/errors";
import { useDocuments } from "@/queries/documents-queries";
import { useAddEvalQuestion } from "@/queries/evals-queries";
import { useDownRatedAnswers } from "@/queries/feedback-queries";

interface AddQuestionFormProps {
  setId: string;
  collectionId: string;
  onDone: () => void;
}

export const AddQuestionForm = ({ setId, collectionId, onDone }: AddQuestionFormProps) => {
  const add = useAddEvalQuestion(setId);
  const documents = useDocuments(collectionId);
  const rated = useDownRatedAnswers(collectionId);
  // The answer the question was taken from, shown so the expected answer can be written against it.
  const [source, setSource] = useState<RatedAnswer | null>(null);
  const { register, control, handleSubmit, setValue, reset } = useForm<CreateEvalQuestionInput>({
    resolver: zodResolver(createEvalQuestionSchema),
    defaultValues: { question: "", expectedAnswer: "", expectedDocumentId: ANY_DOCUMENT },
  });

  const documentOptions = {
    [ANY_DOCUMENT]: "Any document",
    ...Object.fromEntries((documents.data ?? []).filter((document) => document.status === "ready").map((document) => [document.resourceId, document.title])),
  };
  const ratedOptions = Object.fromEntries((rated.data ?? []).map((item) => [item.resourceId, item.question]));

  const handlePickRated = (id: string) => {
    const item = rated.data?.find((entry) => entry.resourceId === id);
    if (!item) return;
    setSource(item);
    setValue("question", item.question, { shouldDirty: true });
  };

  const handleSave = handleSubmit((values) =>
    add.mutate(
      { ...values, expectedDocumentId: values.expectedDocumentId === ANY_DOCUMENT ? undefined : values.expectedDocumentId },
      {
        onSuccess: () => {
          reset({ question: "", expectedAnswer: "", expectedDocumentId: values.expectedDocumentId });
          onDone();
        },
        onError: (error) => Notification.error(getErrorMessage(error)),
      },
    ),
  );

  return (
    <form onSubmit={handleSave} noValidate className="panel panel-pad grid gap-3">
      {rated.data && rated.data.length > 0 && (
        <div className="grid gap-2 fill-field">
          <Select
            aria-label="Start from an answer you rated down"
            className="w-full"
            placeholder={`Start from an answer you rated down (${rated.data.length})`}
            value={source?.resourceId ?? null}
            onValueChange={(next) => handlePickRated(String(next))}
            items={ratedOptions}
          />
          {source && (
            <div className="note-box tone-mute">
              <div className="t-small pb-1">The answer you rated down{source.comment ? ` · your note: “${source.comment}”` : ""}</div>
              <p className="t-note line-clamp-5 whitespace-pre-wrap">{source.answer}</p>
              <p className="t-small pt-2">Write the answer it should have given below.</p>
            </div>
          )}
        </div>
      )}
      <Input aria-label="Question" className="w-full" placeholder="Question" autoFocus {...register("question")} />
      <Input aria-label="Expected answer" className="w-full" placeholder="Expected answer" {...register("expectedAnswer")} />
      <div className="row">
        <div className="fill-field min-w-55 flex-1">
          <Controller
            name="expectedDocumentId"
            control={control}
            render={({ field }) => (
              <Select
                aria-label="Expected document"
                className="w-full"
                value={field.value ?? ANY_DOCUMENT}
                onValueChange={(next) => field.onChange(String(next))}
                items={documentOptions}
              />
            )}
          />
        </div>
        <Button type="button" variant="secondary" onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" loading={add.isPending}>
          Add question
        </Button>
      </div>
    </form>
  );
};
