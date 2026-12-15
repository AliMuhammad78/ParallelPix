import { useState, useEffect } from "react";

import {
  FlaskConical,
  Cpu,
  Microchip,
  Zap,
  Clock,
  Activity,
  TrendingUp,
  ArrowLeftRight,
  AlertCircle,
  RotateCcw,
  CheckCircle2,
} from "lucide-react";

// Common components
import PageHeader from "../components/common/PageHeader";
import Button from "../components/common/Button";
import Loader from "../components/common/Loader";

// Processing components
import ImageUploader from "../components/processing/ImageUploader";
import ImageInfo from "../components/processing/ImageInfo";
import OperationSelector from "../components/processing/OperationSelector";
import DeviceSelector from "../components/processing/DeviceSelector";
import ImageComparison from "../components/processing/ImageComparison";
import DownloadResults from "../components/processing/DownloadResults";

// Performance components
import MetricsCard from "../components/performance/MetricsCard";
import ExecutionChart from "../components/performance/ExecutionChart";
import SpeedupChart from "../components/performance/SpeedupChart";
import BenchmarkTable from "../components/performance/BenchmarkTable";

// API services
import {
  processImage,
  getHardwareInfo,
  getErrorMessage,
} from "../services/api";


const MAX_IMAGE_PIXELS = 3840 * 2160;


function ProcessingLab() {

  const [file, setFile] = useState(null);
  const [imageInfo, setImageInfo] = useState(null);

  const [operation, setOperation] = useState("grayscale");
  const [device, setDevice] = useState("compare");

  const [width, setWidth] = useState(512);
  const [height, setHeight] = useState(512);

  const [hardware, setHardware] = useState(null);
  const [result, setResult] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hardwareError, setHardwareError] = useState("");


  // ================= HARDWARE DETECTION =================

  useEffect(() => {

    let active = true;

    const fetchHardware = async () => {

      try {

        const data = await getHardwareInfo();

        if (!active) return;

        setHardware(data);

        if (!data.gpu.available) {
          setDevice("cpu");
        }

      } catch (error) {

        if (active) {
          setHardwareError(getErrorMessage(error));
        }

      }
    };

    fetchHardware();

    return () => {
      active = false;
    };

  }, []);


  // ================= IMAGE METADATA =================

  useEffect(() => {

    setImageInfo(null);

    if (!file) return;

    let active = true;

    const url = URL.createObjectURL(file);
    const image = new Image();

    image.onload = () => {

      if (!active) return;

      const pixels =
        image.naturalWidth * image.naturalHeight;

      setImageInfo({
        width: image.naturalWidth,
        height: image.naturalHeight,
        total_pixels: pixels,
        megapixels: Number(
          (pixels / 1_000_000).toFixed(2)
        ),
        file_size_bytes: file.size,
        file_size_kb: file.size / 1024,
        channels: null,
        mode: null,
      });

      if (pixels > MAX_IMAGE_PIXELS) {

        setError(
          "Image exceeds the maximum supported pixel count."
        );

      }
    };

    image.onerror = () => {

      if (active) {
        setError("Unable to read the selected image.");
      }

    };

    image.src = url;

    return () => {

      active = false;
      image.onload = null;
      image.onerror = null;
      URL.revokeObjectURL(url);

    };

  }, [file]);


  // ================= INPUT HANDLERS =================

  const handleFileChange = (selectedFile) => {

    setFile(selectedFile);
    setImageInfo(null);
    setResult(null);
    setError("");

  };


  const updateSetting = (setter, value) => {

    setter(value);
    setResult(null);
    setError("");

  };


  // ================= IMAGE PROCESSING =================

  const handleProcess = async () => {

    if (loading) return;

    setError("");

    if (!file || !imageInfo) {

      setError("Please upload a valid image first.");
      return;

    }

    if (imageInfo.total_pixels > MAX_IMAGE_PIXELS) {

      setError("Image exceeds the maximum supported resolution.");
      return;

    }

    if (device !== "cpu" && hardware?.gpu?.available === false) {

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

      const data = await processImage({
        file,
        operation,
        device,
        width: outputWidth,
        height: outputHeight,
      });

      setResult(data);
      setImageInfo(data.image_info);

    } catch (error) {

      setError(getErrorMessage(error));

    } finally {

      setLoading(false);

    }

  };


  // ================= RESET =================

  const handleReset = () => {

    setFile(null);
    setImageInfo(null);
    setResult(null);
    setError("");

    setOperation("grayscale");

    setDevice(
      hardware?.gpu?.available === false
        ? "cpu"
        : "compare"
    );

    setWidth(512);
    setHeight(512);

  };


  // ================= PERFORMANCE DATA =================

  const benchmark = result?.benchmark;

  const metrics = benchmark
    ? [
        {
          title: "CPU Execution Time",
          value: benchmark.execution_time.cpu_ms,
          unit: "ms",
          icon: Cpu,
          variant: "cpu",
          decimals: 4,
          description: "Single-threaded CPU baseline",
        },
        {
          title: "GPU Computation Time",
          value: benchmark.execution_time.gpu_ms,
          unit: "ms",
          icon: Microchip,
          variant: "gpu",
          decimals: 4,
          description: "Excluding input and output transfers",
        },
        {
          title: "GPU Total Time",
          value: benchmark.execution_time.gpu_total_ms,
          unit: "ms",
          icon: ArrowLeftRight,
          variant: "info",
          decimals: 4,
          description: "Including memory transfers",
        },
        {
          title: "Computation Speedup",
          value: benchmark.speedup.computation,
          unit: "×",
          icon: Zap,
          variant:
            benchmark.speedup.computation >= 1
              ? "success"
              : "warning",
          description: "CPU time / GPU computation time",
        },
        {
          title: "End-to-End Speedup",
          value: benchmark.speedup.end_to_end,
          unit: "×",
          icon: TrendingUp,
          variant:
            benchmark.speedup.end_to_end >= 1
              ? "success"
              : "warning",
          description: "Speedup including memory transfers",
        },
        {
          title: "CPU Throughput",
          value: benchmark.throughput.cpu_mpps,
          unit: "MP/s",
          icon: Activity,
          variant: "cpu",
          description: "Input megapixels per second",
        },
        {
          title: "GPU Throughput",
          value: benchmark.throughput.gpu_mpps,
          unit: "MP/s",
          icon: Activity,
          variant: "gpu",
          description: "Computation-only throughput",
        },
        {
          title: "GPU Total Throughput",
          value: benchmark.throughput.gpu_total_mpps,
          unit: "MP/s",
          icon: Activity,
          variant: "info",
          description: "Throughput including transfers",
        },
        {
          title: "End-to-End Time Reduction",
          value: benchmark.time_reduction.end_to_end_percent,
          unit: "%",
          icon: Clock,
          variant:
            benchmark.time_reduction.end_to_end_percent >= 0
              ? "success"
              : "warning",
          description: "Negative values indicate slower GPU execution",
        },
      ]
    : [];


  const singleDevicePerformance =
    result && !benchmark
      ? result.performance?.[result.device]
      : null;


  return (
    <>

      {/* Page Header */}

      <PageHeader
        title="Image Processing Lab"
        description="Upload images, execute image processing operations on CPU and GPU, and analyze real performance measurements using PyTorch and NVIDIA CUDA."
        icon={FlaskConical}
        badge="Real-Time Computing Laboratory"
      />


      <section className="container-custom py-10 md:py-14">

        {/* Hardware Connection Warning */}

        {hardwareError && (

          <div className="mb-6 flex items-center gap-3 rounded-xl border border-amber-500/20 bg-amber-500/10 p-4 text-sm text-amber-400">

            <AlertCircle size={20} className="shrink-0" />

            Hardware detection failed: {hardwareError}

          </div>

        )}


        {/* Configuration Dashboard */}

        <div className="grid items-start gap-6 xl:grid-cols-2">

          <div className="min-w-0 space-y-6">

            <ImageUploader
              file={file}
              onFileChange={handleFileChange}
              disabled={loading}
            />

            <ImageInfo imageInfo={imageInfo} />

          </div>


          <div className="min-w-0 space-y-6">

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

            <DeviceSelector
              device={device}
              onDeviceChange={(value) =>
                updateSetting(setDevice, value)
              }
              gpuAvailable={
                hardware?.gpu?.available ?? null
              }
              gpuName={hardware?.gpu?.name}
              disabled={loading}
            />

          </div>

        </div>


        {/* Execution Controls */}

        <div className="card mt-6">

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

            <div>

              <h2 className="text-lg font-semibold">
                Ready to Process
              </h2>

              <p className="mt-2 text-sm text-muted">
                Execute the selected operation on your chosen
                computing device.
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
                  !file ||
                  !imageInfo ||
                  imageInfo.total_pixels > MAX_IMAGE_PIXELS ||
                  (
                    device !== "cpu" &&
                    hardware?.gpu?.available === false
                  )
                }
                onClick={handleProcess}
              >
                {loading
                  ? "Processing..."
                  : device === "compare"
                    ? "Run CPU & GPU Comparison"
                    : `Run ${device.toUpperCase()} Processing`}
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


        {/* Processing Loader */}

        {loading && (

          <div className="card mt-6">

            <Loader
              message="Processing Image..."
              description={
                device === "compare"
                  ? "Executing CPU and GPU operations, warm-up runs, performance benchmarks, and output validation."
                  : `Executing image processing on ${device.toUpperCase()}.`
              }
              size="lg"
            />

          </div>

        )}


        {/* Processing Success */}

        {result && !loading && (

          <div
            role="status"
            className="mt-6 flex items-center gap-3 rounded-xl border border-primary/20 bg-primary/10 p-4 text-sm text-primary-light"
          >

            <CheckCircle2 size={22} />

            Image processing completed successfully.

          </div>

        )}


        {/* Image Comparison */}

        <div className="mt-8">

          <ImageComparison
            file={file}
            result={result}
          />

        </div>


        {/* CPU and GPU Performance Dashboard */}

        {benchmark && (

          <div className="mt-10 space-y-6 animate-fade-in">

            <div>

              <span className="badge mb-4">
                <Activity size={15} />
                Measured Performance
              </span>

              <h2 className="text-2xl font-bold md:text-3xl">
                Performance Analysis
              </h2>

              <p className="mt-2 text-sm text-muted">
                Actual CPU and GPU measurements from the
                benchmarking engine.
              </p>

            </div>


            {/* Performance Metrics */}

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

              {metrics.map((metric) => (

                <MetricsCard
                  key={metric.title}
                  {...metric}
                />

              ))}

            </div>


            {/* Benchmark Configuration */}

            <div className="card">

              <h3 className="mb-5 font-semibold">
                Benchmark Configuration
              </h3>

              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

                {[
                  [
                    "CPU Threads",
                    benchmark.hardware.cpu_threads,
                  ],
                  [
                    "Warm-up Runs",
                    benchmark.benchmark_config.warmup_runs,
                  ],
                  [
                    "Benchmark Runs",
                    benchmark.benchmark_config.benchmark_runs,
                  ],
                  [
                    "Timing Statistic",
                    benchmark.benchmark_config.statistic,
                  ],
                ].map(([label, value]) => (

                  <div
                    key={label}
                    className="rounded-xl border border-border bg-background p-4"
                  >

                    <p className="text-xs text-muted">
                      {label}
                    </p>

                    <p className="mt-2 text-xl font-semibold capitalize text-primary-light">
                      {value}
                    </p>

                  </div>

                ))}

              </div>

            </div>


            {/* Performance Charts */}

            <ExecutionChart results={benchmark} />

            <SpeedupChart results={benchmark} />


            {/* Benchmark Table */}

            <BenchmarkTable results={benchmark} />

          </div>

        )}


        {/* Single Device Performance */}

        {singleDevicePerformance && (

          <div className="mt-10">

            <h2 className="mb-6 text-2xl font-bold">
              {result.device.toUpperCase()} Performance
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">

              <MetricsCard
                title="Execution Time"
                value={
                  singleDevicePerformance.execution_time_ms
                }
                unit="ms"
                decimals={4}
                icon={Clock}
                variant={
                  result.device === "cpu" ? "cpu" : "gpu"
                }
                description={
                  result.device === "gpu"
                    ? "Including memory transfers"
                    : "Single-threaded CPU processing"
                }
              />

              <MetricsCard
                title="Throughput"
                value={
                  singleDevicePerformance.throughput_mpps
                }
                unit="MP/s"
                icon={Activity}
                variant={
                  result.device === "cpu" ? "cpu" : "gpu"
                }
                description="Input megapixels processed per second"
              />

            </div>

          </div>

        )}


        {/* Download Results */}

        <div className="mt-8">

          <DownloadResults result={result} />

        </div>

      </section>

    </>
  );
}

export default ProcessingLab;