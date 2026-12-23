import { useState } from "react";

import type { UsageRange } from "@/config/constants";
import type { UsageSummary } from "@/types";

import { Notification } from "@/components/ui/custom-toast";

import { getErrorMessage } from "@/lib/api/errors";
import { useAdminUsage, useExportUsage, useUsage } from "@/queries/usage-queries";
import { downloadText } from "@/utils/download-csv";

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
    isLoading: query.isPending,
    isError: query.isError,
    errorMessage: query.isError ? getErrorMessage(query.error) : "",
    isEmpty: !!data && data.totals.requests === 0,
    isExporting: exporter.isPending,
    refetch: query.refetch,
    handleExport,
  };
};
