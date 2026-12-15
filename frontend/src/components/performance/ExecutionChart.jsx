import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import { BarChart3 } from "lucide-react";


function ExecutionChart({ results }) {

  const benchmarkResults = Array.isArray(results)
    ? results
    : results
      ? [results]
      : [];


  const chartData = benchmarkResults
    .filter((result) => result?.execution_time)
    .map((result) => ({

      resolution:
        result.resolution ||
        `${result.image_info.width} × ${result.image_info.height}`,

      cpu: result.execution_time.cpu_ms,

      gpu: result.execution_time.gpu_ms,

      gpuTotal: result.execution_time.gpu_total_ms,

    }));


  return (
    <div className="card">

      {/* Header */}

      <div className="mb-6 flex items-center gap-3">

        <div className="rounded-xl bg-primary/10 p-3">
          <BarChart3 size={24} className="text-primary" />
        </div>

        <div>
          <h2 className="text-xl font-semibold">
            Execution Time Comparison
          </h2>

          <p className="mt-1 text-xs text-muted">
            CPU vs GPU processing time in milliseconds
          </p>
        </div>

      </div>


      {/* Chart */}

      {chartData.length > 0 ? (

        <>

          <div className="h-[350px] w-full min-w-0">

            <ResponsiveContainer width="100%" height="100%">

              <BarChart
                data={chartData}
                margin={{
                  top: 15,
                  right: 15,
                  left: 0,
                  bottom: 15,
                }}
                barGap={5}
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
                  tickFormatter={(value) => `${value} ms`}
                  domain={[0, "auto"]}
                  width={75}
                />

                <Tooltip
                  cursor={{
                    fill: "rgba(255,255,255,0.04)",
                  }}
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
                    `${Number(value).toFixed(4)} ms`,
                    name,
                  ]}
                />

                <Legend
                  wrapperStyle={{
                    fontSize: "12px",
                    paddingTop: "20px",
                  }}
                />


                {/* CPU Execution Time */}

                <Bar
                  dataKey="cpu"
                  name="CPU Execution"
                  fill="#f59e0b"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={60}
                  animationDuration={800}
                />


                {/* GPU Computation Time */}

                <Bar
                  dataKey="gpu"
                  name="GPU Computation"
                  fill="#76b900"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={60}
                  animationDuration={1000}
                />


                {/* GPU Total Execution Time */}

                <Bar
                  dataKey="gpuTotal"
                  name="GPU Including Transfers"
                  fill="#3b82f6"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={60}
                  animationDuration={1200}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>


          {/* Chart Information */}

          <div className="mt-6 grid gap-3 sm:grid-cols-3">

            <div className="rounded-xl border border-cpu/20 bg-cpu/5 p-4">

              <h3 className="mb-2 text-sm font-semibold text-cpu">
                CPU Execution
              </h3>

              <p className="text-xs leading-relaxed text-muted">
                Single-threaded CPU processing time.
              </p>

            </div>

            <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">

              <h3 className="mb-2 text-sm font-semibold text-primary-light">
                GPU Computation
              </h3>

              <p className="text-xs leading-relaxed text-muted">
                GPU processing time excluding input and output
                memory transfers.
              </p>

            </div>

            <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-4">

              <h3 className="mb-2 text-sm font-semibold text-blue-400">
                GPU Total Time
              </h3>

              <p className="text-xs leading-relaxed text-muted">
                GPU computation including RAM-to-VRAM
                and VRAM-to-RAM transfers.
              </p>

            </div>

          </div>

          <p className="mt-5 text-center text-xs text-muted">
            Lower execution time indicates better performance.
          </p>

        </>

      ) : (

        /* Empty State */

        <div className="flex min-h-[350px] flex-col items-center justify-center rounded-xl border border-dashed border-border bg-background p-6 text-center">

          <BarChart3
            size={48}
            className="mb-4 text-muted/40"
          />

          <h3 className="font-semibold text-muted">
            No Performance Data
          </h3>

          <p className="mt-2 text-sm text-muted">
            Run a CPU and GPU comparison to visualize execution times.
          </p>

        </div>

      )}

    </div>
  );
}

export default ExecutionChart;