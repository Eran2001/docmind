import { useContext } from "react";
import { Chart } from "@cloudflare/kumo";

import type { UsageDailyPoint } from "@/types";

import { echarts } from "@/lib/echarts";
import { PageLoadingContext } from "@/lib/page-loading";
import { useThemeStore } from "@/stores/theme-store";
import { dailyCostOptions } from "@/utils/chart-options";

const CHART_HEIGHT = 240;

export const DailyCostChart = ({ days }: { days: UsageDailyPoint[] }) => {
  const isDark = useThemeStore((state) => state.isDark);
  const isLoading = useContext(PageLoadingContext);

  // The placeholder takes exactly the chart's room.
  if (isLoading) return <div className="chart-placeholder" style={{ height: CHART_HEIGHT }} />;

  return (
    <div role="img" aria-label="Cost for each day in the period">
      <Chart echarts={echarts} isDarkMode={isDark} height={CHART_HEIGHT} options={dailyCostOptions(days, isDark)} />
    </div>
  );
};
