import { ChartPalette, type KumoChartOption } from "@cloudflare/kumo";

import type { UsageDailyPoint } from "@/types";

import { prefersReducedMotion } from "@/lib/motion";
import { formatUsd } from "@/utils/format-cost";
import { formatChartDate } from "@/utils/format-date";

/* Charts draw their text on a canvas, so it is sized here to match the rest of the screen. */
const AXIS_TEXT = 13;

/** The brand indigo as hex, because a canvas chart can't read the CSS `oklch()` tokens. Keep in step with `--dm-brand` in index.css. */
const BRAND_LINE = { light: "#5053d8", dark: "#717df7" } as const;

/** Axis labels never use exponents: tiny peaks (a free local model) get as many decimals as needed to tell the ticks apart. */
const axisDecimals = (peak: number) => {
  if (peak >= 1 || peak === 0) return 0;
  return Math.min(8, Math.max(2, Math.ceil(-Math.log10(peak)) + 1));
};

/** A line of daily cost with a soft fill under it. Hovering a day shows its cost and requests. */
export const dailyCostOptions = (days: UsageDailyPoint[], dark: boolean): KumoChartOption => {
  const color = dark ? BRAND_LINE.dark : BRAND_LINE.light;
  const text = ChartPalette.text("primary", dark);
  const peak = days.reduce((most, day) => Math.max(most, day.costUsd), 0);
  const decimals = axisDecimals(peak);

  return {
    grid: { left: 56 + Math.max(0, decimals - 2) * 7, right: 18, top: 16, bottom: 32 },
    animation: !prefersReducedMotion(),
    animationDuration: 600,
    aria: { enabled: true },
    tooltip: { trigger: "axis", valueFormatter: (value) => formatUsd(Number(value)) },
    xAxis: {
      type: "category",
      data: days.map((day) => day.date),
      boundaryGap: false,
      axisTick: { show: false },
      axisLabel: { color: text, fontSize: AXIS_TEXT, hideOverlap: true, formatter: (value: string) => formatChartDate(value) },
    },
    yAxis: {
      type: "value",
      min: 0,
      axisLabel: { color: text, fontSize: AXIS_TEXT, formatter: (value: number) => `$${decimals ? value.toFixed(decimals) : value}` },
      splitLine: { lineStyle: { type: "dashed", opacity: 0.35 } },
    },
    series: [
      {
        type: "line",
        name: "Daily cost",
        showSymbol: false,
        symbolSize: 7,
        lineStyle: { width: 2, color },
        itemStyle: { color },
        areaStyle: { color, opacity: 0.08 },
        data: days.map((day) => day.costUsd),
      },
    ],
  };
};
