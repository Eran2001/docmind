import { useState } from "react";

import type { UsageDailyPoint } from "@/types";

export type Metric = "requests" | "cost";

const STEPS = [1, 2, 2.5, 5, 10];
const WHOLE_STEPS = [1, 2, 5, 10];

/** Three even gridlines with round numbers, so the top one is at or above the tallest bar. Counts step in whole numbers. */
const scaleFor = (highest: number, isWhole: boolean) => {
  const raw = Math.max(highest, isWhole ? 3 : 1e-9) / 3;
  const magnitude = 10 ** Math.floor(Math.log10(raw));
  const steps = isWhole ? WHOLE_STEPS : STEPS;
  const step = (steps.find((candidate) => candidate * magnitude >= raw) ?? 10) * magnitude;
  return { step, top: step * 3 };
};

const dayLabel = (date: string) => new Date(`${date.slice(0, 10)}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

export const formatMetric = (metric: Metric, value: number) => {
  if (metric === "requests") return Math.round(value).toLocaleString("en-US");
  return `$${value < 0.2 ? value.toFixed(3) : value.toFixed(2)}`;
};

const valueOf = (day: UsageDailyPoint, metric: Metric) => (metric === "requests" ? day.requests : day.costUsd);

interface UsageChartProps {
  days: UsageDailyPoint[];
  metric: Metric;
}

export const UsageChart = ({ days, metric }: UsageChartProps) => {
  const [hovered, setHovered] = useState(-1);
  const { step, top } = scaleFor(
    days.reduce((most, day) => Math.max(most, valueOf(day, metric)), 0),
    metric === "requests",
  );
  const every = days.length > 20 ? 7 : 3;
  const unit = metric === "requests" ? " requests" : "";

  return (
    <div className="chart" role="group" aria-label={metric === "requests" ? "Requests per day" : "Cost per day"}>
      {[0, 1, 2, 3].map((index) => (
        <div key={index} className="chart-grid" aria-hidden="true" style={{ bottom: `calc(1.875rem + (100% - 1.875rem) * ${index / 3})` }}>
          <span>{index ? formatMetric(metric, step * index) : "0"}</span>
        </div>
      ))}
      <div className="chart-bars">
        {days.map((day, index) => {
          const value = valueOf(day, metric);
          const label = `${dayLabel(day.date)}: ${formatMetric(metric, value)}${unit}`;
          const height = `${(value / top) * 100}%`;
          return (
            <button
              key={day.date}
              type="button"
              className="chart-col"
              aria-label={label}
              onMouseEnter={() => setHovered(index)}
              onFocus={() => setHovered(index)}
              onMouseLeave={() => setHovered(-1)}
              onBlur={() => setHovered(-1)}
            >
              <i className={hovered === index ? "chart-bar chart-bar-on" : "chart-bar"} style={{ height }} />
              {hovered === index && (
                <span className={index > days.length / 2 ? "chart-tip chart-tip-end" : "chart-tip"} style={{ bottom: `calc(${height} + 0.625rem)` }}>
                  {label}
                </span>
              )}
              {(days.length - 1 - index) % every === 0 && (
                <span aria-hidden="true" className="chart-x">
                  {dayLabel(day.date)}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const UsageTable = ({ days }: { days: UsageDailyPoint[] }) => (
  <div className="chart-table" tabIndex={0} role="region" aria-label="Daily usage">
    <table className="data-table">
      <thead>
        <tr>
          <th scope="col">Day</th>
          <th scope="col" className="cell-number">
            Requests
          </th>
          <th scope="col" className="cell-number">
            Cost
          </th>
        </tr>
      </thead>
      <tbody>
        {[...days].reverse().map((day) => (
          <tr key={day.date}>
            <th scope="row">{dayLabel(day.date)}</th>
            <td className="cell-number">{formatMetric("requests", day.requests)}</td>
            <td className="cell-number">{formatMetric("cost", day.costUsd)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
