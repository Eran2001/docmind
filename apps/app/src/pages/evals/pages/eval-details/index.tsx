import { useParams } from "@tanstack/react-router";
import { Button, LinkButton } from "@/components/ui/button";
import { Tabs } from "@/components/ui/tabs";

import * as Icon from "@/components/icons";
import { EmptyList } from "@/components/shared/empty-list";
import { PageHeader, PageShell } from "@/components/shared/page-shell";

import { routes } from "@/config/routes";

import { HistoryTab } from "./components/history-tab";
import { QuestionsTab } from "./components/questions-tab";
import { ResultsTab } from "./components/results-tab";
import { RunSummary } from "./components/run-summary";
import { useEvalDetails, type EvalTab } from "./use-eval-details";

const EvalDetails = () => {
  const { setId } = useParams({ strict: false }) as { setId: string };
  const page = useEvalDetails(setId);
  const data = page.set;

  if (page.isMissing) {
    return (
      <PageShell isLoading={false}>
        <EmptyList title="Eval set not found" description={page.errorMessage || "It may have been deleted."} icon={<Icon.FlaskConical size={20} />}>
          <LinkButton variant="primary" href={routes.evals}>
            Back to evals
          </LinkButton>
        </EmptyList>
      </PageShell>
    );
  }

  const tabs: { value: EvalTab; label: string }[] = [
    { value: "results", label: page.run ? `Run #${page.run.number}` : "Results" },
    { value: "questions", label: `Questions ${data?.questionCount ?? 0}` },
    { value: "history", label: `History ${page.runs.length}` },
  ];

  return (
    <PageShell isLoading={page.isLoading}>
      <PageHeader
        title={data?.name ?? "Loading the eval set"}
        description={data ? `${data.questionCount} questions on ${data.collectionName}${page.judge ? ` · judged by ${page.judge}` : ""}` : "Loading the eval set"}
      >
        <LinkButton variant="ghost" href={routes.evals}>
          All eval sets
        </LinkButton>
        <Button
          variant="primary"
          size="lg"
          className="btn-run"
          loading={page.isRunning}
          disabled={!page.canRun || !data}
          title={page.canRun ? undefined : "Not available in the demo"}
          onClick={page.handleRun}
        >
          <span className="t-tabular">{page.runs.length > 0 && !page.isRunning ? "Run again" : page.runLabel}</span>
        </Button>
      </PageHeader>

      <RunSummary run={page.run} previous={page.previous} detail={page.runDetail.data} questionCount={data?.questionCount ?? 0} />

      <div className="eval-tabs">
        <Tabs label="Eval set" value={page.tab} onValueChange={(next) => page.setTab(next as EvalTab)} tabs={tabs} />
      </div>

      {page.tab === "results" && (
        <ResultsTab
          hasRuns={page.runs.length > 0}
          run={page.runDetail.data}
          isRunLoading={page.runDetail.isPending && page.runs.length > 0}
          isRunning={page.isRunning}
          onRun={page.handleRun}
        />
      )}
      {page.tab === "questions" && data && <QuestionsTab setId={setId} collectionId={data.collectionId} questions={data.questions} />}
      {page.tab === "history" && <HistoryTab runs={page.runs} selectedId={page.runId} onSelect={page.handleSelectRun} />}
    </PageShell>
  );
};

export default EvalDetails;
