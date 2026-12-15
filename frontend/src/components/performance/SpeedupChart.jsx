import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
} from "recharts";

import { Zap, TrendingUp, Info } from "lucide-react";


function SpeedupChart({ results }) {

  const benchmarkResults = Array.isArray(results)
    ? results
    : results
      ? [results]
      : [];


  const chartData = benchmarkResults
    .filter((result) => result?.speedup)
    .map((result) => ({

      resolution:
        result.resolution ||
        `${result.image_info.width} × ${result.image_info.height}`,

      computation: result.speedup.computation,

      endToEnd: result.speedup.end_to_end,

    }));


  return (
    <div className="card">

      {/* Header */}

      <div className="mb-6 flex items-center gap-3">

        <div className="rounded-xl bg-primary/10 p-3">
          <TrendingUp size={24} className="text-primary" />
        </div>

        <div>
          <h2 className="text-xl font-semibold">
            GPU Speedup Analysis
          </h2>

          <p className="mt-1 text-xs text-muted">
            Relative GPU performance compared to CPU execution
          </p>
        </div>

      </div>


      {/* Speedup Chart */}

      {chartData.length > 0 ? (

        <>

          <div className="h-[350px] w-full min-w-0">

            <ResponsiveContainer width="100%" height="100%">

              <LineChart
                data={chartData}
                margin={{
                  top: 20,
                  right: 20,
                  left: 0,
                  bottom: 15,
                }}
              >

                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#27272a"
                  vertical={false}
                />

                <XAxis
                  dataKey="resolution"
                  stroke="#a1a1aa"
                  tick={{ fontSize: 12 }}
                  tickLine={false}
                  axisLine={{ stroke: "#27272a" }}
                />

                <YAxis
                  stroke="#a1a1aa"
                  tick={{ fontSize: 12 }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${value}×`}
                  domain={[0, (dataMax) => Math.max(1.2, dataMax * 1.1)]}
                  width={60}
                />

                <Tooltip
                  contentStyle={{
                    backgroundColor: "#18181c",
                    border: "1px solid #3f3f46",
                    borderRadius: "12px",
                  }}
                  labelStyle={{
                    color: "#ffffff",
                    marginBottom: "8px",
                  }}
                  formatter={(value, name) => [
                    `${Number(value).toFixed(4)}×`,
                    name,
                  ]}
                />

                <Legend
                  wrapperStyle={{
                    fontSize: "12px",
                    paddingTop: "20px",
                  }}
                />


                {/* Equal Performance Reference */}

                <ReferenceLine
                  y={1}
                  stroke="#f59e0b"
                  strokeDasharray="6 6"
                  strokeWidth={1.5}
                  label={{
                    value: "CPU Baseline (1×)",
                    position: "insideTopRight",
                    fill: "#f59e0b",
                    fontSize: 11,
                  }}
                />


                {/* GPU Computation Speedup */}

                <Line
                  type="linear"
                  dataKey="computation"
                  name="Computation Speedup"
                  stroke="#76b900"
                  strokeWidth={3}
                  dot={{
                    r: 5,
                    fill: "#76b900",
                    strokeWidth: 2,
                    stroke: "#09090b",
                  }}
                  activeDot={{ r: 8 }}
                  animationDuration={1000}
                />


                {/* End-to-End Speedup */}

                <Line
                  type="linear"
                  dataKey="endToEnd"
                  name="End-to-End Speedup"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{
                    r: 5,
                    fill: "#3b82f6",
                    strokeWidth: 2,
                    stroke: "#09090b",
                  }}
                  activeDot={{ r: 8 }}
                  animationDuration={1200}
                />

              </LineChart>

            </ResponsiveContainer>

          </div>


          {/* Speedup Interpretation */}

          <div className="mt-6 grid gap-3 sm:grid-cols-3">

            <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">

              <h3 className="mb-2 text-lg font-bold text-primary-light">
                &gt; 1×
              </h3>

              <p className="text-sm font-semibold">
                GPU is Faster
              </p>

              <p className="mt-2 text-xs leading-relaxed text-muted">
                GPU execution takes less time than CPU execution.
              </p>

            </div>

            <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-4">

              <h3 className="mb-2 text-lg font-bold text-blue-400">
                = 1×
              </h3>

              <p className="text-sm font-semibold">
                Equal Performance
              </p>

              <p className="mt-2 text-xs leading-relaxed text-muted">
                Both computing devices take the same execution time.
              </p>

            </div>

            <div className="rounded-xl border border-cpu/20 bg-cpu/5 p-4">

              <h3 className="mb-2 text-lg font-bold text-cpu">
                &lt; 1×
              </h3>

              <p className="text-sm font-semibold">
                CPU is Faster
              </p>

              <p className="mt-2 text-xs leading-relaxed text-muted">
                GPU overhead may outweigh the benefits of parallel execution.
              </p>

            </div>

          </div>


          {/* Speedup Formula */}

          <div className="mt-5 flex items-start gap-3 rounded-xl border border-border bg-background p-4">

            <Info
              size={20}
              className="shrink-0 text-primary"
            />

            <div>

              <p className="text-sm font-semibold">
                Speedup Formula
              </p>

              <p className="mt-2 font-mono text-sm text-primary-light">
                Speedup = CPU Time / GPU Time
              </p>

              <p className="mt-2 text-xs leading-relaxed text-muted">
                Computation speedup excludes input and output
                memory transfers. End-to-end speedup includes
                these transfers.
              </p>

            </div>

          </div>

        </>

      ) : (

        /* Empty State */

        <div className="flex min-h-[350px] flex-col items-center justify-center rounded-xl border border-dashed border-border bg-background p-6 text-center">

          <Zap
            size={48}
            className="mb-4 text-muted/40"
          />

          <h3 className="font-semibold text-muted">
            No Speedup Data
          </h3>

          <p className="mt-2 text-sm text-muted">
            Run a benchmark to compare CPU and GPU performance.
          </p>

        </div>

      )}

    </div>
  );
}

export default SpeedupChart;