// Only the parts of ECharts the app draws, so the rest is not downloaded.
// Kumo's chart component takes this instance as a prop for that reason.
import * as echarts from "echarts/core";
import { LineChart } from "echarts/charts";
import { AriaComponent, GridComponent, TooltipComponent } from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";

echarts.use([LineChart, AriaComponent, GridComponent, TooltipComponent, CanvasRenderer]);

export { echarts };
