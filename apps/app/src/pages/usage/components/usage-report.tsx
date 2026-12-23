import { useState } from "react";

import { Button, LinkButton } from "@/components/ui/button";
import { Tabs } from "@/components/ui/tabs";

import * as Icon from "@/components/icons";
import { EmptyList } from "@/components/shared/empty-list";
import { PageHeader, PageShell } from "@/components/shared/page-shell";

import { USAGE_RANGES, type UsageRange } from "@/config/constants";
import { routes } from "@/config/routes";
import { RANGE_LONG } from "@/constant/usage-data";

import { useUsageReport } from "../use-usage-report";
import { ByType } from "./by-type";
import { TopUsersCard } from "./top-users-card";
import { UsageChart, UsageTable, type Metric } from "./usage-chart";
import { UsageTiles } from "./usage-tiles";

/** The usage screen. `isAdmin` shows everyone's, with the top users. */
export const UsageReport = ({ isAdmin = false }: { isAdmin?: boolean }) => {
  const report = useUsageReport(isAdmin);
  const [metric, setMetric] = useState<Metric>("requests");
  const [isTable, setTable] = useState(false);
  const totals = report.data?.totals;
  const days = report.data?.daily ?? [];

  return (
    <PageShell isLoading={report.isLoading}>
      <PageHeader title={isAdmin ? "Admin usage" : "Usage"} description={isAdmin ? `All users · ${RANGE_LONG[report.range]}` : RANGE_LONG[report.range]}>
        <Tabs
          label="Date range"
          value={String(report.range)}
          onValueChange={(next) => report.setRange(Number(next) as UsageRange)}
          tabs={USAGE_RANGES.map((range) => ({ value: String(range), label: `${range} days` }))}
        />
        <Button variant="secondary" icon={<Icon.Download size={16} />} loading={report.isExporting} disabled={!report.data} onClick={report.handleExport}>
          Export
        </Button>
      </PageHeader>

      {report.isError && (
        <EmptyList title="Couldn't load usage" description={report.errorMessage} icon={<Icon.TriangleAlert size={20} className="t-danger" />}>
          <Button variant="secondary" onClick={() => report.refetch()}>
            Try again
          </Button>
        </EmptyList>
      )}

      {report.isEmpty && (
        <EmptyList title="No usage in this period" description="Costs and tokens appear here once you ask questions or upload documents." icon={<Icon.ChartLine size={20} />}>
          <LinkButton variant="primary" href={routes.collections}>
            Go to collections
          </LinkButton>
        </EmptyList>
      )}

      {!report.isEmpty && !report.isError && (
        <>
          <section className="pn usage-main">
            <UsageTiles requests={totals?.requests ?? 0} tokens={totals?.tokens ?? 0} costUsd={totals?.costUsd ?? 0} metric={metric} onPick={setMetric} />
            <div className="usage-bar">
              <h2>{metric === "requests" ? "Requests per day" : "Cost per day"}</h2>
              <Button variant="secondary" onClick={() => setTable(!isTable)}>
                {isTable ? "Show chart" : "Show table"}
              </Button>
            </div>
            {isTable ? <UsageTable days={days} /> : <UsageChart days={days} metric={metric} />}
          </section>
          <ByType byKind={report.data?.byKind ?? []} isLoading={report.isLoading} />
          {isAdmin && <TopUsersCard users={report.topUsers} isLoading={report.isLoading} />}
        </>
      )}
    </PageShell>
  );
};
