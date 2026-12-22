import { Button, LinkButton, Tabs } from "@cloudflare/kumo";

import * as Icon from "@/components/icons";
import { EmptyList } from "@/components/shared/empty-list";
import { PageHeader, PageShell } from "@/components/shared/page-shell";
import { DailyCostChart } from "@/components/shared/daily-cost-chart";

import { USAGE_RANGES, type UsageRange } from "@/config/constants";
import { routes } from "@/config/routes";
import { RANGE_LONG } from "@/constant/usage-data";
import { formatUsd } from "@/utils/format-cost";

import { useUsageReport } from "../use-usage-report";
import { BreakdownCard } from "./breakdown-card";
import { StatStrip } from "./stat-strip";
import { TopUsersCard } from "./top-users-card";

/** The usage screen. `isAdmin` shows everyone's, with the top users. */
export const UsageReport = ({ isAdmin = false }: { isAdmin?: boolean }) => {
  const report = useUsageReport(isAdmin);
  const peak = (report.data?.daily ?? []).reduce((most, day) => Math.max(most, day.costUsd), 0);
  const crumbs = isAdmin ? [{ label: "Admin" }, { label: "Usage" }] : [{ label: "Usage" }];

  return (
    <PageShell crumbs={crumbs} isLoading={report.isLoading}>
      <PageHeader
        title={isAdmin ? "Admin usage" : "Usage"}
        description={isAdmin ? `All users · ${RANGE_LONG[report.range]}` : `Your requests across all collections · ${RANGE_LONG[report.range]}`}
      >
        <Tabs
          variant="segmented"
          value={String(report.range)}
          onValueChange={(next) => report.setRange(Number(next) as UsageRange)}
          tabs={USAGE_RANGES.map((days) => ({ value: String(days), label: `${days}d` }))}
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
        <EmptyList
          title="No usage in this period"
          description="Costs and tokens appear here once you ask questions or upload documents."
          icon={<Icon.ChartLine size={20} />}
        >
          <LinkButton variant="primary" href={routes.collections}>
            Go to collections
          </LinkButton>
        </EmptyList>
      )}

      {!report.isEmpty && !report.isError && (
        <>
          <StatStrip stats={report.stats} />
          <section className="panel panel-pad grid gap-3" aria-labelledby="daily-title">
            <div className="row justify-between">
              <h2 id="daily-title" className="t-section">
                Daily cost
              </h2>
              <span className="t-note" data-value>
                USD · peak {formatUsd(peak)}
              </span>
            </div>
            <DailyCostChart days={report.data?.daily ?? []} />
          </section>
          <BreakdownCard byKind={report.data?.byKind ?? []} totalCost={report.data?.totals.costUsd ?? 0} isLoading={report.isLoading} />
          {isAdmin && <TopUsersCard users={report.topUsers} isLoading={report.isLoading} />}
        </>
      )}
    </PageShell>
  );
};
