import { useParams } from "@tanstack/react-router";
import { Button, LinkButton, Tabs } from "@cloudflare/kumo";

import * as Icon from "@/components/icons";
import { EmptyList } from "@/components/shared/empty-list";
import { PageHeader, PageShell } from "@/components/shared/page-shell";

import { routes } from "@/config/routes";
import { formatDateTime, formatDuration } from "@/utils/format-date";

import { HistoryTab } from "./components/history-tab";
import { QuestionsTab } from "./components/questions-tab";
import { ResultsTab } from "./components/results-tab";
import { RunCards } from "./components/run-cards";
import { useEvalDetails, type EvalTab } from "./use-eval-details";

const EvalDetails = () => {
  const { setId } = useParams({ strict: false }) as { setId: string };
  const page = useEvalDetails(setId);
  const data = page.set;

  if (page.isMissing) {
    return (
      <PageShell crumbs={[{ label: "Evals", to: routes.evals }, { label: "Not found" }]} isLoading={false}>
        <EmptyList title="Eval set not found" description={page.errorMessage || "It may have been deleted."} icon={<Icon.FlaskConical size={20} />}>
          <LinkButton variant="primary" href={routes.evals}>
            Back to evals
          </LinkButton>
        </EmptyList>
      </PageShell>
    );
  }

  const tabs: { value: EvalTab; label: string }[] = [
    { value: "results", label: page.run ? `Run #${page.run.number} results` : "Results" },
    { value: "questions", label: `Questions (${data?.questionCount ?? 0})` },
    { value: "history", label: `Run history (${page.runs.length})` },
  ];

  return (
    <PageShell crumbs={[{ label: "Evals", to: routes.evals }, { label: data?.name ?? "…" }]} isLoading={page.isLoading}>
      <PageHeader
        title={data?.name ?? "Loading the eval set"}
        description={data?.description ?? (page.isLoading ? "Loading the description" : "No description")}
        backTo={routes.evals}
      >
        <Button
          variant="primary"
          icon={<Icon.Zap size={16} />}
          loading={page.isRunning}
          disabled={!page.canRun || !data}
          title={page.canRun ? undefined : "Not available in the demo"}
          onClick={page.handleRun}
        >
          <span className="t-tabular">{page.runLabel}</span>
        </Button>
      </PageHeader>

      <dl className="facts">
        <div>
          <dt className="fact-label">Collection</dt>
          <dd className="fact-value">{data?.collectionName ?? "Loading collection"}</dd>
        </div>
        <div>
          <dt className="fact-label">Questions</dt>
          <dd className="fact-value">{data?.questionCount ?? 0}</dd>
        </div>
        <div>
          <dt className="fact-label">Judge</dt>
          <dd className="fact-value">{page.judge ?? "—"}</dd>
        </div>
      </dl>

      {(page.isLoading || (page.runs.length > 0 && page.run)) && (
        <section className="grid gap-3">
          <div className="row justify-between">
            <h2 className="t-section">
              {page.run ? (page.run.id === page.runs[0]?.id ? `Latest run · #${page.run.number}` : `Run #${page.run.number}`) : "Latest run"}
            </h2>
            <span className="t-note">
              {page.run?.startedAt ? formatDateTime(page.run.startedAt) : ""}
              {page.run?.durationMs ? ` · ${formatDuration(page.run.durationMs)}` : ""}
            </span>
          </div>
          <RunCards run={page.run} previous={page.previous} />
        </section>
      )}

      <Tabs variant="underline" value={page.tab} onValueChange={(next) => page.setTab(next as EvalTab)} tabs={tabs} />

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
