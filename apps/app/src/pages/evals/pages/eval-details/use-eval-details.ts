import { useEffect, useRef, useState } from "react";

import type { EvalRun } from "@/types";

import { Notification } from "@/components/ui/custom-toast";

import { getErrorMessage } from "@/lib/api/errors";
import { useDemo } from "@/queries/auth-queries";
import { useEvalRun, useEvalSet, useStartEvalRun } from "@/queries/evals-queries";

export type EvalTab = "results" | "questions" | "history";

const NO_RUNS: EvalRun[] = [];

export const useEvalDetails = (setId: string) => {
  const set = useEvalSet(setId);
  const start = useStartEvalRun(setId);
  // Demo visitors can't run evals: they spend AI credits.
  const isDemo = useDemo() !== null;
  const [tab, setTab] = useState<EvalTab>("results");
  const [selectedRunId, setSelectedRunId] = useState<string | null>(null);

  const runs = set.data?.runs ?? NO_RUNS;
  const activeRun = runs.find((run) => run.status === "queued" || run.status === "running");
  const runId = selectedRunId ?? runs.find((run) => run.status === "done")?.id ?? runs[0]?.id;
  const run = runs.find((item) => item.id === runId);
  const previous = run ? runs.find((item) => item.number < run.number && item.status === "done") : undefined;
  const runDetail = useEvalRun(runId);

  // Say so once when a run we watched while it was running finishes.
  const watching = useRef<Set<string>>(new Set());
  useEffect(() => {
    for (const item of runs) {
      if (item.status === "queued" || item.status === "running") watching.current.add(item.id);
      else if (watching.current.delete(item.id) && item.status === "done" && item.avgCorrectness !== null && item.avgFaithfulness !== null) {
        Notification.success(`Run #${item.number} finished · correctness ${item.avgCorrectness.toFixed(2)}, faithfulness ${item.avgFaithfulness.toFixed(2)}.`);
        setSelectedRunId(item.id);
        setTab("results");
      }
    }
  }, [runs]);

  const handleRun = () =>
    start.mutate(undefined, {
      onSuccess: (started) => {
        setSelectedRunId(started.id);
        setTab("results");
      },
      onError: (error) => Notification.error(getErrorMessage(error)),
    });

  const handleSelectRun = (id: string) => {
    setSelectedRunId(id);
    setTab("results");
  };

  return {
    set: set.data,
    isLoading: set.isPending,
    isMissing: set.isError || (set.isSuccess && !set.data),
    errorMessage: set.isError ? getErrorMessage(set.error) : "",
    runs,
    run,
    previous,
    runDetail,
    runId,
    judge: (activeRun ?? run ?? runs[0])?.judgeModel,
    isRunning: !!activeRun || start.isPending,
    runLabel: activeRun ? `Running ${activeRun.progress.done}/${activeRun.progress.total}` : "Run eval",
    canRun: !isDemo,
    tab,
    setTab,
    handleRun,
    handleSelectRun,
  };
};
