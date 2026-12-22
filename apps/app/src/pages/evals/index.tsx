import { useNavigate } from "@tanstack/react-router";
import { Button } from "@cloudflare/kumo";

import * as Icon from "@/components/icons";
import { EmptyList } from "@/components/shared/empty-list";
import { PageHeader, PageShell } from "@/components/shared/page-shell";
import { SearchBox } from "@/components/shared/search-box";

import { PLACEHOLDER_EVAL_SETS } from "@/constant/evals-data";
import { routes } from "@/config/routes";

import { EvalSetTable } from "./components/eval-set-table";
import { NewEvalSetDialog } from "./components/new-eval-set-dialog";
import { useEvalsPage } from "./use-evals-page";

const Evals = () => {
  const page = useEvalsPage();
  const navigate = useNavigate();
  const isEmpty = !page.isLoading && !page.isError && page.all.length === 0;

  return (
    <PageShell crumbs={[{ label: "Evals" }]} isLoading={page.isLoading}>
      <PageHeader title="Evals" description="Test questions with known answers. Run them after changing documents or retrieval settings to catch regressions.">
        {page.canCreate && (
          <Button variant="primary" icon={<Icon.Plus size={16} />} onClick={() => page.setCreating(true)}>
            New eval set
          </Button>
        )}
      </PageHeader>

      {page.all.length > 0 && (
        <div className="row">
          <SearchBox label="Filter eval sets" placeholder="Filter eval sets" value={page.query} onChange={page.setQuery} />
        </div>
      )}

      {page.isError && (
        <EmptyList title="Couldn't load eval sets" description={page.errorMessage} icon={<Icon.TriangleAlert size={20} className="t-danger" />}>
          <Button variant="secondary" onClick={() => page.refetch()}>
            Try again
          </Button>
        </EmptyList>
      )}

      {isEmpty && (
        <EmptyList title="No eval sets yet" description="Create an eval set to measure answer quality for a collection." icon={<Icon.FlaskConical size={20} />}>
          {page.canCreate && (
            <Button variant="primary" icon={<Icon.Plus size={16} />} onClick={() => page.setCreating(true)}>
              New eval set
            </Button>
          )}
        </EmptyList>
      )}

      {(page.isLoading || page.all.length > 0) && (
        <section className="panel panel-column">
          {page.visible.length === 0 && !page.isLoading ? (
            <p className="t-sub py-10 text-center">No eval sets match “{page.query}”.</p>
          ) : (
            <EvalSetTable sets={page.isLoading ? PLACEHOLDER_EVAL_SETS : page.visible} />
          )}
        </section>
      )}

      {page.isCreating && <NewEvalSetDialog onClose={() => page.setCreating(false)} onCreated={(id) => navigate({ to: routes.evalSet(id) })} />}
    </PageShell>
  );
};

export default Evals;
