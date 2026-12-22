import type { CreateEvalQuestionInput, CreateEvalSetInput } from "@/schemas";
import type { ApiEnvelope, EvalQuestion, EvalRun, EvalRunDetail, EvalSetDetail, EvalSetSummary } from "@/types";

import { privateApi } from "@/lib/api/private-api";

type EvalSetDto = Omit<EvalSetSummary, "id"> & { resourceId: string };
type EvalQuestionDto = Omit<EvalQuestion, "id"> & { resourceId: string };
type EvalRunDto = Omit<EvalRun, "id"> & { resourceId: string };
type EvalSetDetailDto = Omit<EvalSetDetail, "id" | "questions" | "runs"> & {
  resourceId: string;
  questions: EvalQuestionDto[];
  runs: EvalRunDto[];
};
type EvalRunDetailDto = Omit<EvalRunDetail, "id"> & { resourceId: string };

export const evalsService = {
  listSets: async (): Promise<EvalSetSummary[]> => {
    const { data } = await privateApi.get<{ result: EvalSetDto[] }>("/evals/sets");
    return data.result.map(mapSetSummary);
  },
  createSet: async (input: CreateEvalSetInput): Promise<EvalSetSummary> => {
    const { data: envelope } = await privateApi.post<ApiEnvelope<{ result: true }>>("/evals/sets", input, {
      preserveEnvelope: true,
    });
    if (!envelope.resourceId) throw new Error("Eval set creation returned no resourceId.");
    const { data } = await privateApi.get<EvalSetDetailDto>(`/evals/sets/${envelope.resourceId}`);
    return mapSetSummary(data);
  },
  getSet: async (id: string): Promise<EvalSetDetail> => {
    const { data } = await privateApi.get<EvalSetDetailDto>(`/evals/sets/${id}`);
    return mapSetDetail(data);
  },
  removeSet: async (id: string): Promise<void> => {
    await privateApi.delete(`/evals/sets/${id}`);
  },
  addQuestion: async (setId: string, input: CreateEvalQuestionInput): Promise<EvalQuestion> => {
    const { data: envelope } = await privateApi.post<ApiEnvelope<{ result: true }>>(`/evals/sets/${setId}/questions`, input, { preserveEnvelope: true });
    if (!envelope.resourceId) throw new Error("Eval question creation returned no resourceId.");
    const set = await evalsService.getSet(setId);
    const question = set.questions.find((item) => item.id === envelope.resourceId);
    if (!question) throw new Error("Created eval question could not be loaded.");
    return question;
  },
  removeQuestion: async (questionId: string): Promise<void> => {
    await privateApi.delete(`/evals/questions/${questionId}`);
  },
  startRun: async (setId: string): Promise<EvalRun> => {
    const { data: envelope } = await privateApi.post<ApiEnvelope<{ result: true }>>(`/evals/sets/${setId}/runs`, {}, { preserveEnvelope: true });
    if (!envelope.resourceId) throw new Error("Eval run creation returned no resourceId.");
    const { data } = await privateApi.get<EvalRunDetailDto>(`/evals/runs/${envelope.resourceId}`);
    return mapRun(data);
  },
  getRun: async (runId: string): Promise<EvalRunDetail> => {
    const { data } = await privateApi.get<EvalRunDetailDto>(`/evals/runs/${runId}`);
    return { ...data, id: data.resourceId };
  },
};

const mapSetSummary = (set: EvalSetDto): EvalSetSummary => {
  const { resourceId, ...fields } = set;
  return { ...fields, id: resourceId };
};

const mapQuestion = (question: EvalQuestionDto): EvalQuestion => {
  const { resourceId, ...fields } = question;
  return { ...fields, id: resourceId };
};

const mapRun = (run: EvalRunDto): EvalRun => {
  const { resourceId, ...fields } = run;
  return { ...fields, id: resourceId };
};

const mapSetDetail = (set: EvalSetDetailDto): EvalSetDetail => {
  return {
    ...mapSetSummary(set),
    questions: set.questions.map(mapQuestion),
    runs: set.runs.map(mapRun),
  };
};
