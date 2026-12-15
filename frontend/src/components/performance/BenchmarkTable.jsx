import {
  Table2,
  CheckCircle2,
  AlertCircle,
  Info,
} from "lucide-react";

function BenchmarkTable({ results }) {

  const benchmarkResults = Array.isArray(results)
    ? results
    : results
      ? [results]
      : [];

  const formatNumber = (value, decimals = 2) => {
    return typeof value === "number"
      ? value.toFixed(decimals)
      : "—";
  };

  const speedupColor = (value) => {
    if (value > 1) return "text-primary-light";
    if (value < 1) return "text-cpu";
    return "text-white";
  };

  const columns = [
    "Resolution",
    "Total Pixels",
    "CPU Time",
    "GPU Time",
    "GPU Total Time",
    "Compute Speedup",
    "End-to-End Speedup",
    "CPU Throughput",
    "GPU Throughput",
    "GPU Total Throughput",
    "Time Reduction",
    "Validation",
  ];

  return (
    <div className="card">

      {/* Header */}

      <div className="mb-6 flex items-center gap-3">

        <div className="rounded-xl bg-primary/10 p-3">
          <Table2 size={24} className="text-primary" />
        </div>

        <div>
          <h2 className="text-xl font-semibold">
            Detailed Benchmark Results
          </h2>

          <p className="mt-1 text-xs text-muted">
            Comprehensive CPU and GPU performance metrics
          </p>
        </div>

      </div>


      {benchmarkResults.length > 0 ? (

        <>

          {/* Benchmark Table */}

          <div className="overflow-x-auto rounded-xl border border-border">

            <table className="w-full whitespace-nowrap text-left text-sm">

              <thead className="border-b border-border bg-background">

                <tr>

                  {columns.map((column) => (

                    <th
                      key={column}
                      scope="col"
                      className="px-4 py-4 text-xs font-semibold uppercase tracking-wider text-muted"
                    >
                      {column}
                    </th>

                  ))}

                </tr>

              </thead>


              <tbody className="divide-y divide-border">

                {benchmarkResults.map((result, index) => {

                  const info = result.image_info;
                  const times = result.execution_time;
                  const speedup = result.speedup;
                  const throughput = result.throughput;
                  const reduction = result.time_reduction;
                  const validation = result.validation;

                  return (
                    <tr
                      key={`${info.width}-${info.height}-${index}`}
                      className="transition-colors hover:bg-white/5"
                    >

                      {/* Resolution */}

                      <td className="px-4 py-4 font-semibold text-white">
                        {info.width} × {info.height}
                      </td>


                      {/* Pixel Count */}

                      <td className="px-4 py-4 text-muted tabular-nums">
                        {info.total_pixels.toLocaleString()}
                      </td>


                      {/* CPU Time */}

                      <td className="px-4 py-4 font-medium text-cpu tabular-nums">
                        {formatNumber(times.cpu_ms, 4)} ms
                      </td>


                      {/* GPU Computation Time */}

                      <td className="px-4 py-4 font-medium text-primary-light tabular-nums">
                        {formatNumber(times.gpu_ms, 4)} ms
                      </td>


                      {/* GPU Total Time */}

                      <td className="px-4 py-4 font-medium text-blue-400 tabular-nums">
                        {formatNumber(times.gpu_total_ms, 4)} ms
                      </td>


                      {/* Computation Speedup */}

                      <td
                        className={`px-4 py-4 font-semibold tabular-nums ${
                          speedupColor(speedup.computation)
                        }`}
                      >
                        {formatNumber(speedup.computation)}×
                      </td>


                      {/* End-to-End Speedup */}

                      <td
                        className={`px-4 py-4 font-semibold tabular-nums ${
                          speedupColor(speedup.end_to_end)
                        }`}
                      >
                        {formatNumber(speedup.end_to_end)}×
                      </td>


                      {/* CPU Throughput */}

                      <td className="px-4 py-4 text-muted tabular-nums">
                        {formatNumber(throughput.cpu_mpps)} MP/s
                      </td>


                      {/* GPU Throughput */}

                      <td className="px-4 py-4 text-primary-light tabular-nums">
                        {formatNumber(throughput.gpu_mpps)} MP/s
                      </td>


                      {/* GPU Total Throughput */}

                      <td className="px-4 py-4 text-blue-400 tabular-nums">
                        {formatNumber(throughput.gpu_total_mpps)} MP/s
                      </td>


                      {/* End-to-End Time Reduction */}

                      <td
                        className={`px-4 py-4 font-medium tabular-nums ${
                          reduction.end_to_end_percent >= 0
                            ? "text-primary-light"
                            : "text-cpu"
                        }`}
                      >
                        {formatNumber(
                          reduction.end_to_end_percent
                        )}%
                      </td>


                      {/* Output Validation */}

                      <td className="px-4 py-4">

                        {validation.outputs_matched ? (

                          <span className="inline-flex items-center gap-2 rounded-lg border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary-light">

                            <CheckCircle2 size={15} />

                            Matched

                          </span>

                        ) : (

                          <span className="inline-flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-1.5 text-xs font-medium text-red-400">

                            <AlertCircle size={15} />

                            Mismatch

                          </span>

                        )}

                      </td>

                    </tr>
                  );
                })}

              </tbody>

            </table>

          </div>


          {/* Benchmark Information */}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-muted">

            <span>
              Total benchmark results: {benchmarkResults.length}
            </span>

            <span>
              Execution times measured in milliseconds
            </span>

          </div>


          {/* Interpretation Note */}

          <div className="mt-5 flex items-start gap-3 rounded-xl border border-border bg-background p-4">

            <Info
              size={20}
              className="shrink-0 text-primary"
            />

            <div>

              <h3 className="text-sm font-semibold">
                Understanding the Results
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-muted">

                A speedup greater than 1× indicates faster GPU
                execution. Negative time reduction indicates
                that GPU execution took longer than CPU execution.

                GPU total time includes memory transfers, and
                throughput is measured in input megapixels
                per second.

              </p>

            </div>

          </div>

        </>

      ) : (

        /* Empty State */

        <div className="flex min-h-[250px] flex-col items-center justify-center rounded-xl border border-dashed border-border bg-background p-6 text-center">

          <Table2
            size={44}
            className="mb-4 text-muted/40"
          />

          <h3 className="font-semibold text-muted">
            No Benchmark Results
          </h3>

          <p className="mt-2 text-sm text-muted">
            Run a benchmark to view detailed performance metrics.
          </p>

        </div>

      )}

    </div>
  );
}

export default BenchmarkTable;