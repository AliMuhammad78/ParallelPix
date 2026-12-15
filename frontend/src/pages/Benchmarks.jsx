import { useState, useEffect } from "react";

import {
  BarChart3,
  Zap,
  Cpu,
  Microchip,
  TrendingUp,
  Activity,
  Clock,
  AlertCircle,
  CheckCircle2,
  FileSpreadsheet,
  FileJson,
  RotateCcw,
  Grid3X3,
  Info,
} from "lucide-react";

import PageHeader from "../components/common/PageHeader";
import Button from "../components/common/Button";
import Loader from "../components/common/Loader";

import OperationSelector from "../components/processing/OperationSelector";

import MetricsCard from "../components/performance/MetricsCard";
import ExecutionChart from "../components/performance/ExecutionChart";
import SpeedupChart from "../components/performance/SpeedupChart";
import BenchmarkTable from "../components/performance/BenchmarkTable";

import {
  runBenchmark,
  getHardwareInfo,
  downloadReport,
  getErrorMessage,
} from "../services/api";


const resolutions = [
  { name: "480p", width: 640, height: 480 },
  { name: "720p", width: 1280, height: 720 },
  { name: "1080p", width: 1920, height: 1080 },
  { name: "1440p", width: 2560, height: 1440 },
  { name: "4K", width: 3840, height: 2160 },
];

const MAX_IMAGE_PIXELS = 3840 * 2160;


function Benchmarks() {

  const [operation, setOperation] = useState("grayscale");

  const [width, setWidth] = useState(512);
  const [height, setHeight] = useState(512);

  const [hardware, setHardware] = useState(null);
  const [result, setResult] = useState(null);

  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(null);

  const [error, setError] = useState("");


  // ================= HARDWARE DETECTION =================

  useEffect(() => {

    let active = true;

    getHardwareInfo()
      .then((data) => {

        if (active) {
          setHardware(data);
        }

      })
      .catch(() => {
        // Hardware availability remains unverified
      });

    return () => {
      active = false;
    };

  }, []);


  // ================= UPDATE SETTINGS =================

  const updateSetting = (setter, value) => {

    setter(value);
    setResult(null);
    setError("");

  };


  // ================= RUN BENCHMARK =================

  const handleBenchmark = async () => {

    if (loading) return;

    setError("");

    if (hardware?.gpu?.available === false) {

      setError("CUDA GPU is unavailable.");
      return;

    }

    const outputWidth =
      operation === "resize" ? Number(width) : 512;

    const outputHeight =
      operation === "resize" ? Number(height) : 512;

    if (
      operation === "resize" &&
      (
        !Number.isInteger(outputWidth) ||
        !Number.isInteger(outputHeight) ||
        outputWidth <= 0 ||
        outputHeight <= 0 ||
        outputWidth * outputHeight > MAX_IMAGE_PIXELS
      )
    ) {

      setError("Please enter valid output dimensions.");
      return;

    }

    setLoading(true);
    setResult(null);

    try {

      const data = await runBenchmark({
        operation,
        width: outputWidth,
        height: outputHeight,
      });

      setResult(data);

    } catch (error) {

      setError(getErrorMessage(error));

    } finally {

      setLoading(false);

    }

  };


  // ================= REPORT DOWNLOAD =================

  const handleDownload = async (format) => {

    if (!result?.results?.length || downloading) return;

    setDownloading(format);
    setError("");

    try {

      await downloadReport(
        result.results,
        format
      );

    } catch (error) {

      setError(getErrorMessage(error));

    } finally {

      setDownloading(null);

    }

  };


  // ================= RESET =================

  const handleReset = () => {

    setOperation("grayscale");
    setWidth(512);
    setHeight(512);
    setResult(null);
    setError("");

  };


  // ================= SUMMARY CALCULATIONS =================

  const results = result?.results || [];

  const hasResults = results.length > 0;

  const bestCompute = hasResults
    ? results.reduce((best, current) =>
        current.speedup.computation > best.speedup.computation
          ? current
          : best
      )
    : null;

  const bestEndToEnd = hasResults
    ? results.reduce((best, current) =>
        current.speedup.end_to_end > best.speedup.end_to_end
          ? current
          : best
      )
    : null;

  const averageSpeedup = hasResults
    ? results.reduce(
        (total, item) =>
          total + item.speedup.computation,
        0
      ) / results.length
    : 0;

  const gpuWins = results.filter(
    (item) => item.speedup.end_to_end > 1
  ).length;

  const cpuWins = results.filter(
    (item) => item.speedup.end_to_end < 1
  ).length;

  const ties = results.length - gpuWins - cpuWins;

  const allMatched =
    hasResults &&
    results.every(
      (item) => item.validation.outputs_matched
    );

  const bestThroughput = hasResults
    ? Math.max(
        ...results.map(
          (item) => item.throughput.gpu_mpps
        )
      )
    : 0;


  return (
    <>

      {/* Page Header */}

      <PageHeader
        title="Performance Benchmarks"
        description="Measure and compare actual CPU and GPU performance across different image resolutions. Explore execution time, speedup, throughput, and memory transfer overhead."
        icon={BarChart3}
        badge="Performance Evaluation"
      />


      <section className="container-custom py-10 md:py-14">

        {/* Benchmark Configuration */}

        <div className="grid items-start gap-6 xl:grid-cols-2">

          <OperationSelector
            operation={operation}
            onOperationChange={(value) =>
              updateSetting(setOperation, value)
            }
            width={width}
            height={height}
            onWidthChange={(value) =>
              updateSetting(setWidth, value)
            }
            onHeightChange={(value) =>
              updateSetting(setHeight, value)
            }
            disabled={loading}
          />


          {/* Test Resolutions */}

          <div className="card">

            <div className="mb-6 flex items-center gap-3">

              <div className="rounded-xl bg-primary/10 p-3">
                <Grid3X3
                  size={24}
                  className="text-primary"
                />
              </div>

              <div>

                <h2 className="text-lg font-semibold">
                  Benchmark Resolutions
                </h2>

                <p className="mt-1 text-xs text-muted">
                  Automatically test five different workloads
                </p>

              </div>

            </div>


            <div className="space-y-3">

              {resolutions.map((resolution) => (

                <div
                  key={resolution.name}
                  className="flex items-center justify-between gap-4 rounded-xl border border-border bg-background p-4"
                >

                  <div className="flex items-center gap-3">

                    <div className="flex h-12 w-14 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-sm font-bold text-primary-light">

                      {resolution.name}

                    </div>

                    <div>

                      <p className="text-sm font-semibold">
                        {resolution.width} × {resolution.height}
                      </p>

                      <p className="mt-1 text-xs text-muted">

                        {(
                          resolution.width *
                          resolution.height
                        ).toLocaleString()} pixels

                      </p>

                    </div>

                  </div>

                  <CheckCircle2
                    size={20}
                    className="shrink-0 text-primary"
                  />

                </div>

              ))}

            </div>


            {/* Hardware Status */}

            <div className="mt-5 rounded-xl border border-border bg-background p-4">

              <div className="flex items-center gap-3">

                <Microchip
                  size={24}
                  className={
                    hardware?.gpu?.available
                      ? "text-primary"
                      : "text-muted"
                  }
                />

                <div>

                  <p className="text-sm font-semibold">

                    {hardware?.gpu?.available
                      ? "CUDA GPU Available"
                      : hardware?.gpu?.available === false
                        ? "CUDA GPU Unavailable"
                        : "GPU Availability Unverified"}

                  </p>

                  <p className="mt-1 text-xs text-muted">

                    {hardware?.gpu?.name ||
                      "Hardware information not available"}

                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>


        {/* Benchmark Methodology */}

        <div className="card mt-6">

          <h2 className="mb-5 text-lg font-semibold">
            Benchmark Methodology
          </h2>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

            {[
              ["CPU Threads", "1"],
              ["Warm-up Runs", "5"],
              ["Measured Runs", "10"],
              ["Timing Statistic", "Median"],
            ].map(([label, value]) => (

              <div
                key={label}
                className="rounded-xl border border-border bg-background p-5"
              >

                <p className="text-xs text-muted">
                  {label}
                </p>

                <p className="mt-3 text-2xl font-bold text-primary-light">
                  {value}
                </p>

              </div>

            ))}

          </div>

          <div className="mt-5 flex items-start gap-3 text-xs leading-relaxed text-muted">

            <Info
              size={19}
              className="shrink-0 text-primary"
            />

            <p>
              Benchmarks use reproducible synthetic image tensors.
              CPU and GPU execute identical operations. CUDA
              synchronization ensures that GPU computation completes
              before execution time is recorded.
            </p>

          </div>

        </div>


        {/* Execution Controls */}

        <div className="card mt-6">

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

            <div>

              <h2 className="text-lg font-semibold">
                Execute Performance Benchmark
              </h2>

              <p className="mt-2 text-sm text-muted">
                Compare CPU and GPU execution across all five resolutions.
              </p>

            </div>


            <div className="flex flex-wrap gap-3">

              <Button
                variant="secondary"
                icon={RotateCcw}
                disabled={loading}
                onClick={handleReset}
              >
                Reset
              </Button>

              <Button
                icon={Zap}
                size="lg"
                loading={loading}
                disabled={
                  hardware?.gpu?.available === false
                }
                onClick={handleBenchmark}
              >
                {loading
                  ? "Running Benchmarks..."
                  : "Run All Benchmarks"}
              </Button>

            </div>

          </div>


          {/* Error Message */}

          {error && (

            <div
              role="alert"
              className="mt-5 flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400"
            >

              <AlertCircle size={20} className="shrink-0" />

              {error}

            </div>

          )}

        </div>


        {/* Loading State */}

        {loading && (

          <div className="card mt-6">

            <Loader
              message="Running Performance Benchmarks..."
              description="Testing CPU and GPU execution across five image resolutions, including warm-up runs, memory transfers, and output validation."
              size="lg"
            />

          </div>

        )}


        {/* Benchmark Results */}

        {hasResults && (

          <div className="mt-10 space-y-6 animate-fade-in">

            <div>

              <span className="badge mb-4">
                <Activity size={15} />
                Actual Performance Measurements
              </span>

              <h2 className="text-2xl font-bold md:text-3xl">
                Benchmark Summary
              </h2>

              <p className="mt-2 text-sm text-muted">

                Completed {results.length} resolution benchmarks
                using the {result.operation} operation.

              </p>

            </div>


            {/* Summary Metrics */}

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

              <MetricsCard
                title="Best Computation Speedup"
                value={bestCompute.speedup.computation}
                unit="×"
                icon={Zap}
                variant={
                  bestCompute.speedup.computation >= 1
                    ? "success"
                    : "warning"
                }
                description={
                  `At ${bestCompute.resolution} resolution`
                }
              />

              <MetricsCard
                title="Best End-to-End Speedup"
                value={bestEndToEnd.speedup.end_to_end}
                unit="×"
                icon={TrendingUp}
                variant={
                  bestEndToEnd.speedup.end_to_end >= 1
                    ? "success"
                    : "warning"
                }
                description={
                  `Including transfers at ${bestEndToEnd.resolution}`
                }
              />

              <MetricsCard
                title="Average Computation Speedup"
                value={averageSpeedup}
                unit="×"
                icon={BarChart3}
                variant={
                  averageSpeedup >= 1
                    ? "gpu"
                    : "warning"
                }
                description="Arithmetic mean across all resolutions"
              />

              <MetricsCard
                title="Peak GPU Throughput"
                value={bestThroughput}
                unit="MP/s"
                icon={Activity}
                variant="gpu"
                description="Maximum computation-only throughput"
              />

              <MetricsCard
                title="GPU Wins"
                value={`${gpuWins} / ${results.length}`}
                icon={Microchip}
                variant="gpu"
                description="Faster including memory transfers"
              />

              <MetricsCard
                title="CPU Wins"
                value={`${cpuWins} / ${results.length}`}
                icon={Cpu}
                variant="cpu"
                description="Faster than total GPU execution"
              />

            </div>


            {/* Output Validation */}

            <div
              className={`flex items-start gap-4 rounded-xl border p-5 ${
                allMatched
                  ? "border-primary/20 bg-primary/5"
                  : "border-red-500/20 bg-red-500/5"
              }`}
            >

              {allMatched ? (

                <CheckCircle2
                  size={26}
                  className="shrink-0 text-primary"
                />

              ) : (

                <AlertCircle
                  size={26}
                  className="shrink-0 text-red-400"
                />

              )}

              <div>

                <h3
                  className={`font-semibold ${
                    allMatched
                      ? "text-primary-light"
                      : "text-red-400"
                  }`}
                >

                  {allMatched
                    ? "All CPU and GPU Outputs Matched"
                    : "Output Validation Differences Detected"}

                </h3>

                <p className="mt-2 text-sm text-muted">

                  {allMatched
                    ? "All benchmarked operations produced numerically equivalent outputs within the configured tolerance."
                    : "One or more benchmark results exceeded the numerical validation tolerance."}

                </p>

              </div>

            </div>


            {/* Performance Charts */}

            <ExecutionChart results={results} />

            <SpeedupChart results={results} />


            {/* Detailed Results */}

            <BenchmarkTable results={results} />


            {/* Performance Interpretation */}

            <div className="card">

              <div className="mb-6 flex items-center gap-3">

                <div className="rounded-xl bg-primary/10 p-3">
                  <TrendingUp
                    size={24}
                    className="text-primary"
                  />
                </div>

                <div>

                  <h2 className="text-xl font-semibold">
                    Performance Interpretation
                  </h2>

                  <p className="mt-1 text-xs text-muted">
                    Compare the overall measured performance
                  </p>

                </div>

              </div>


              <div className="grid gap-4 md:grid-cols-2">

                {results.map((item) => {

                  const speedup = item.speedup.end_to_end;

                  const gpuFaster = speedup > 1;
                  const equal = speedup === 1;

                  const winner = equal
                    ? "Equal Performance"
                    : gpuFaster
                      ? "GPU Faster"
                      : "CPU Faster";

                  const difference = Math.abs(
                    item.execution_time.cpu_ms -
                    item.execution_time.gpu_total_ms
                  );

                  return (
                    <div
                      key={item.resolution}
                      className="rounded-xl border border-border bg-background p-5"
                    >

                      <div className="flex flex-wrap items-center justify-between gap-3">

                        <h3 className="font-semibold">
                          {item.resolution}
                        </h3>

                        <span
                          className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                            equal
                              ? "bg-white/5 text-white"
                              : gpuFaster
                                ? "bg-primary/10 text-primary-light"
                                : "bg-cpu/10 text-cpu"
                          }`}
                        >
                          {winner}
                        </span>

                      </div>

                      <div className="mt-4 space-y-3">

                        <div className="flex justify-between text-xs">

                          <span className="text-muted">
                            CPU Execution
                          </span>

                          <span className="font-semibold text-cpu">
                            {item.execution_time.cpu_ms.toFixed(4)} ms
                          </span>

                        </div>

                        <div className="flex justify-between text-xs">

                          <span className="text-muted">
                            GPU Total Execution
                          </span>

                          <span className="font-semibold text-primary-light">
                            {item.execution_time.gpu_total_ms.toFixed(4)} ms
                          </span>

                        </div>

                        <div className="flex justify-between border-t border-border pt-3 text-xs">

                          <span className="text-muted">
                            Time Difference
                          </span>

                          <span className="font-semibold text-white">
                            {difference.toFixed(4)} ms
                          </span>

                        </div>

                      </div>

                    </div>
                  );

                })}

              </div>

              <p className="mt-5 text-xs leading-relaxed text-muted">

                GPU was faster in {gpuWins} workloads,
                CPU was faster in {cpuWins} workloads,
                and {ties} workloads had equal reported performance.
                Comparisons include GPU memory transfers.

              </p>

            </div>


            {/* Benchmark Configuration Used */}

            <div className="card">

              <h2 className="mb-5 flex items-center gap-3 text-lg font-semibold">

                <Clock size={22} className="text-primary" />

                Benchmark Environment

              </h2>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

                {[
                  [
                    "GPU",
                    results[0].hardware.gpu,
                  ],
                  [
                    "CUDA Version",
                    results[0].hardware.cuda_version,
                  ],
                  [
                    "CPU Threads",
                    results[0].hardware.cpu_threads,
                  ],
                  [
                    "Measured Runs",
                    results[0].benchmark_config.benchmark_runs,
                  ],
                ].map(([label, value]) => (

                  <div
                    key={label}
                    className="rounded-xl border border-border bg-background p-4"
                  >

                    <p className="text-xs text-muted">
                      {label}
                    </p>

                    <p className="mt-3 break-words font-semibold text-primary-light">
                      {value}
                    </p>

                  </div>

                ))}

              </div>

            </div>


            {/* Download Reports */}

            <div className="card">

              <h2 className="text-xl font-semibold">
                Export Benchmark Reports
              </h2>

              <p className="mb-6 mt-3 text-sm text-muted">
                Download complete performance measurements
                for further analysis, documentation, or
                academic reporting.
              </p>

              <div className="flex flex-wrap gap-3">

                <Button
                  icon={FileSpreadsheet}
                  loading={downloading === "csv"}
                  disabled={downloading !== null}
                  onClick={() =>
                    handleDownload("csv")
                  }
                >
                  Download CSV Report
                </Button>

                <Button
                  variant="secondary"
                  icon={FileJson}
                  loading={downloading === "json"}
                  disabled={downloading !== null}
                  onClick={() =>
                    handleDownload("json")
                  }
                >
                  Download JSON Report
                </Button>

              </div>

            </div>

          </div>

        )}

      </section>

    </>
  );
}

export default Benchmarks;