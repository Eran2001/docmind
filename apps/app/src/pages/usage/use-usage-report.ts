import { useState } from "react";

import type { UsageRange } from "@/config/constants";
import type { UsageSummary } from "@/types";

import { Notification } from "@/components/ui/custom-toast";

import { getErrorMessage } from "@/lib/api/errors";
import { useAdminUsage, useExportUsage, useUsage } from "@/queries/usage-queries";
import { downloadText } from "@/utils/download-csv";
import { formatCompact, formatNumber, formatSigned, formatUsd, percentChange } from "@/utils/format-cost";

export interface StatSpec {
  label: string;
  value: string;
  delta: string | null;
  isGood?: boolean;
}

const buildStats = (data: UsageSummary | undefined, range: UsageRange): StatSpec[] => {
  const totals = data?.totals;
  const previous = data?.previous;
  const percent = (current: number | undefined, before: number | undefined) => {
    if (current === undefined) return null;
    const change = percentChange(current, before);
    return change === null ? null : formatSigned(change);
  };
  const latencyDelta = totals && previous ? (totals.avgLatencyMs - previous.avgLatencyMs) / 1000 : null;

  return [
    { label: `Total cost · ${range}d`, value: totals ? formatUsd(totals.costUsd) : "—", delta: percent(totals?.costUsd, previous?.costUsd) },
    { label: "Tokens", value: totals ? formatCompact(totals.tokens) : "—", delta: percent(totals?.tokens, previous?.tokens) },
    { label: "Requests", value: totals ? formatNumber(totals.requests) : "—", delta: percent(totals?.requests, previous?.requests) },
    {
      label: "Avg latency",
      value: totals ? `${(totals.avgLatencyMs / 1000).toFixed(1)}s` : "—",
      delta: latencyDelta === null ? null : formatSigned(Number(latencyDelta.toFixed(1)), "s"),
      isGood: latencyDelta !== null && latencyDelta < 0,
    },
  ];
};

/** The report for one person, or for everyone when `isAdmin`. */
export const useUsageReport = (isAdmin: boolean) => {
  const [range, setRange] = useState<UsageRange>(30);
  const mine = useUsage(range);
  const everyone = useAdminUsage(range, isAdmin);
  const query = isAdmin ? everyone : mine;
  const data: UsageSummary | undefined = query.data;
  const exporter = useExportUsage();

  const handleExport = () => {
    if (!data) return;
    // One row per model call, from the API (everyone's for admins).
    exporter.mutate(
      { days: range, admin: isAdmin },
      {
        onSuccess: (csv) => downloadText(`${isAdmin ? "admin-" : ""}usage-${range}d.csv`, csv),
        onError: (error) => Notification.error(getErrorMessage(error)),
      },
    );
  };

  return {
    range,
    setRange,
    data,
    topUsers: everyone.data?.topUsers ?? [],
    stats: buildStats(data, range),
    isLoading: query.isPending,
    isError: query.isError,
    errorMessage: query.isError ? getErrorMessage(query.error) : "",
    isEmpty: !!data && data.totals.requests === 0,
    isExporting: exporter.isPending,
    refetch: query.refetch,
    handleExport,
  };
};
