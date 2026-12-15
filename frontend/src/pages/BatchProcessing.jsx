import { useState, useEffect, useRef } from "react";

import {
  Layers,
  UploadCloud,
  Image as ImageIcon,
  X,
  Zap,
  Clock,
  CheckCircle2,
  AlertCircle,
  Download,
  Cpu,
  Microchip,
  RotateCcw,
  Grid3X3,
  FileSpreadsheet,
  FileJson,
} from "lucide-react";

import PageHeader from "../components/common/PageHeader";
import Button from "../components/common/Button";
import Loader from "../components/common/Loader";

import OperationSelector from "../components/processing/OperationSelector";
import DeviceSelector from "../components/processing/DeviceSelector";

import MetricsCard from "../components/performance/MetricsCard";

import {
  processBatch,
  getHardwareInfo,
  downloadImage,
  downloadReport,
  getErrorMessage,
} from "../services/api";


const MAX_BATCH_SIZE = 10;
const MAX_FILE_SIZE = 20 * 1024 * 1024;
const MAX_IMAGE_PIXELS = 3840 * 2160;


function BatchProcessing() {

  const inputRef = useRef(null);

  const [files, setFiles] = useState([]);
  const [dragging, setDragging] = useState(false);

  const [operation, setOperation] = useState("grayscale");
  const [device, setDevice] = useState("compare");

  const [width, setWidth] = useState(512);
  const [height, setHeight] = useState(512);

  const [hardware, setHardware] = useState(null);
  const [result, setResult] = useState(null);

  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");


  // ================= HARDWARE DETECTION =================

  useEffect(() => {

    let active = true;

    getHardwareInfo()
      .then((data) => {

        if (!active) return;

        setHardware(data);

        if (!data.gpu.available) {
          setDevice("cpu");
        }

      })
      .catch(() => {
        // GPU availability remains unverified
      });

    return () => {
      active = false;
    };

  }, []);


  // ================= FILE SELECTION =================

  const handleFiles = (selectedFiles) => {

    if (loading) return;

    setError("");

    const incomingFiles = Array.from(selectedFiles);

    if (incomingFiles.length === 0) return;

    const validFiles = [];
    const invalidFiles = [];

    incomingFiles.forEach((file) => {

      const validExtension = /\.(jpg|jpeg|png)$/i.test(
        file.name
      );

      if (!validExtension || file.size > MAX_FILE_SIZE) {

        invalidFiles.push(file.name);

      } else {

        validFiles.push(file);

      }

    });

    const combinedFiles = [...files, ...validFiles];

    if (combinedFiles.length > MAX_BATCH_SIZE) {

      setError("A maximum of 10 images is allowed.");
      return;

    }

    setFiles(combinedFiles);
    setResult(null);

    if (invalidFiles.length > 0) {

      setError(
        `Invalid format or file exceeds 20 MB: ${invalidFiles.join(", ")}`
      );

    }

  };


  const removeFile = (index) => {

    setFiles((previous) =>
      previous.filter((_, i) => i !== index)
    );

    setResult(null);
    setError("");

  };


  const updateSetting = (setter, value) => {

    setter(value);
    setResult(null);
    setError("");

  };


  // ================= BATCH PROCESSING =================

  const handleProcess = async () => {

    if (loading) return;

    setError("");

    if (files.length === 0) {

      setError("Please select at least one image.");
      return;

    }

    if (
      device !== "cpu" &&
      hardware?.gpu?.available === false
    ) {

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

      setError("Invalid output image dimensions.");
      return;

    }

    setLoading(true);
    setResult(null);

    try {

      const data = await processBatch({
        files,
        operation,
        device,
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


  // ================= DOWNLOADS =================

  const handleImageDownload = async (item, outputDevice) => {

    setError("");

    try {

      await downloadImage(
        item.outputs[outputDevice].url,
        `${item.filename.replace(/\.[^.]+$/, "")}_${item.operation}_${outputDevice}.png`
      );

    } catch (error) {

      setError(getErrorMessage(error));

    }

  };


  const benchmarkResults =
    result?.results
      ?.map((item) => item.benchmark)
      .filter(Boolean) || [];


  const handleReportDownload = async (format) => {

    setDownloading(true);
    setError("");

    try {

      await downloadReport(benchmarkResults, format);

    } catch (error) {

      setError(getErrorMessage(error));

    } finally {

      setDownloading(false);

    }

  };


  // ================= RESET =================

  const handleReset = () => {

    setFiles([]);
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


  const summary = result?.summary;


  return (
    <>

      <PageHeader
        title="Batch Image Processing"
        description="Process multiple images in a single request, compare CPU and GPU execution, and analyze larger image workloads."
        icon={Layers}
        badge="Multi-Image Processing"
      />


      <section className="container-custom py-10 md:py-14">

        <div className="grid items-start gap-6 xl:grid-cols-2">


          {/* Upload Panel */}

          <div className="card">

            <div className="mb-6 flex items-center gap-3">

              <div className="rounded-xl bg-primary/10 p-3">
                <UploadCloud
                  size={24}
                  className="text-primary"
                />
              </div>

              <div>

                <h2 className="text-lg font-semibold">
                  Upload Images
                </h2>

                <p className="mt-1 text-xs text-muted">
                  Select up to 10 images
                </p>

              </div>

            </div>


            <input
              ref={inputRef}
              type="file"
              multiple
              accept=".jpg,.jpeg,.png"
              disabled={loading}
              className="hidden"
              onChange={(event) => {
                handleFiles(event.target.files);
                event.target.value = "";
              }}
            />


            {/* Drag and Drop Area */}

            <button
              type="button"
              disabled={
                loading || files.length >= MAX_BATCH_SIZE
              }
              onClick={() => inputRef.current?.click()}
              onDragOver={(event) => {

                event.preventDefault();

                if (!loading) setDragging(true);

              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(event) => {

                event.preventDefault();
                setDragging(false);

                handleFiles(event.dataTransfer.files);

              }}
              className={`
                flex min-h-[230px] w-full flex-col
                items-center justify-center rounded-2xl
                border-2 border-dashed p-6 text-center
                transition-all duration-300
                ${
                  dragging
                    ? "border-primary bg-primary/10"
                    : "border-border bg-background hover:border-primary/50"
                }
              `}
            >

              <UploadCloud
                size={48}
                className="mb-5 text-primary"
              />

              <p className="font-semibold">
                Drag and drop multiple images
              </p>

              <p className="mt-2 text-sm text-muted">
                or click to browse files
              </p>

              <p className="mt-5 text-xs text-muted">
                JPG, JPEG, PNG · 20 MB per image
              </p>

            </button>


            {/* Selected Files */}

            <div className="mt-6 flex items-center justify-between">

              <h3 className="text-sm font-semibold">
                Selected Images
              </h3>

              <span className="badge">
                {files.length} / {MAX_BATCH_SIZE}
              </span>

            </div>


            <div className="mt-4 space-y-3">

              {files.length === 0 && (

                <p className="rounded-xl border border-dashed border-border p-5 text-center text-sm text-muted">
                  No images selected
                </p>

              )}

              {files.map((file, index) => (

                <div
                  key={`${file.name}-${index}`}
                  className="flex items-center gap-3 rounded-xl border border-border bg-background p-4"
                >

                  <div className="rounded-lg bg-primary/10 p-3">

                    <ImageIcon
                      size={21}
                      className="text-primary"
                    />

                  </div>

                  <div className="min-w-0 flex-1">

                    <p className="truncate text-sm font-medium">
                      {file.name}
                    </p>

                    <p className="mt-1 text-xs text-muted">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>

                  </div>

                  <button
                    type="button"
                    aria-label={`Remove ${file.name}`}
                    disabled={loading}
                    onClick={() => removeFile(index)}
                    className="rounded-lg p-2 text-muted hover:bg-red-500/10 hover:text-red-400"
                  >
                    <X size={19} />
                  </button>

                </div>

              ))}

            </div>


            {/* Upload Summary */}

            {files.length > 0 && (

              <div className="mt-5 rounded-xl border border-primary/20 bg-primary/5 p-4">

                <p className="text-xs text-muted">
                  Total Upload Size
                </p>

                <p className="mt-2 text-xl font-bold text-primary-light">

                  {(
                    files.reduce(
                      (total, file) => total + file.size,
                      0
                    ) / 1024 / 1024
                  ).toFixed(2)} MB

                </p>

              </div>

            )}

          </div>


          {/* Processing Configuration */}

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
                Execute Batch Processing
              </h2>

              <p className="mt-2 text-sm text-muted">
                Apply the selected operation to all uploaded images.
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
                loading={loading}
                disabled={
                  files.length === 0 ||
                  (
                    device !== "cpu" &&
                    hardware?.gpu?.available === false
                  )
                }
                onClick={handleProcess}
              >
                Process {files.length} Images
              </Button>

            </div>

          </div>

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
              message="Processing Image Batch..."
              description="Executing the selected operation and collecting performance measurements for each image."
              size="lg"
            />

          </div>

        )}


        {/* Batch Results */}

        {summary && (

          <div className="mt-10 space-y-6 animate-fade-in">

            <div>

              <span className="badge mb-4">
                <Layers size={15} />
                Batch Results
              </span>

              <h2 className="text-2xl font-bold md:text-3xl">
                Processing Summary
              </h2>

            </div>


            {/* Summary Metrics */}

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">

              <MetricsCard
                title="Total Images"
                value={summary.total_images}
                decimals={0}
                icon={Layers}
              />

              <MetricsCard
                title="Successful"
                value={summary.successful_images}
                decimals={0}
                icon={CheckCircle2}
                variant="success"
              />

              <MetricsCard
                title="Failed"
                value={summary.failed_images}
                decimals={0}
                icon={AlertCircle}
                variant={
                  summary.failed_images > 0
                    ? "danger"
                    : "neutral"
                }
              />

              <MetricsCard
                title="Total Pixels"
                value={summary.total_pixels}
                decimals={0}
                icon={Grid3X3}
                variant="gpu"
              />

              <MetricsCard
                title="Total Batch Time"
                value={summary.total_time_ms / 1000}
                unit="sec"
                icon={Clock}
                variant="info"
              />

            </div>


            {/* Individual Image Results */}

            {result.results.map((item, index) => (

              <div key={item.id} className="card">

                <div className="mb-6 flex items-center justify-between gap-3">

                  <div className="min-w-0">

                    <h3 className="truncate text-lg font-semibold">
                      {index + 1}. {item.filename}
                    </h3>

                    <p className="mt-2 text-xs text-muted">
                      {item.image_info.width} ×{" "}
                      {item.image_info.height} · {item.operation}
                    </p>

                  </div>

                  <CheckCircle2
                    size={25}
                    className="shrink-0 text-primary"
                  />

                </div>


                <div className="grid gap-5 md:grid-cols-2">

                  {Object.entries(item.outputs).map(
                    ([outputDevice, output]) => (

                      <div
                        key={outputDevice}
                        className="overflow-hidden rounded-xl border border-border bg-background"
                      >

                        <div className="flex items-center gap-2 border-b border-border p-4">

                          {outputDevice === "cpu" ? (
                            <Cpu
                              size={20}
                              className="text-cpu"
                            />
                          ) : (
                            <Microchip
                              size={20}
                              className="text-primary"
                            />
                          )}

                          <h4 className="text-sm font-semibold">
                            {outputDevice.toUpperCase()} Output
                          </h4>

                        </div>

                        <div className="flex h-60 items-center justify-center p-3">

                          <img
                            src={output.url}
                            alt={`${item.filename} ${outputDevice} output`}
                            loading="lazy"
                            className="h-full w-full rounded-lg object-contain"
                          />

                        </div>

                        <div className="border-t border-border p-4">

                          <p className="mb-4 text-xs text-muted">
                            Resolution: {output.width} × {output.height}
                          </p>

                          <Button
                            variant="secondary"
                            icon={Download}
                            fullWidth
                            onClick={() =>
                              handleImageDownload(
                                item,
                                outputDevice
                              )
                            }
                          >
                            Download Image
                          </Button>

                        </div>

                      </div>

                    )
                  )}

                </div>


                {/* Comparison Metrics */}

                {item.benchmark && (

                  <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-5">

                    {[
                      [
                        "CPU Time",
                        `${item.benchmark.execution_time.cpu_ms.toFixed(4)} ms`,
                        "text-cpu",
                      ],
                      [
                        "GPU Computation",
                        `${item.benchmark.execution_time.gpu_ms.toFixed(4)} ms`,
                        "text-primary-light",
                      ],
                      [
                        "GPU Total Time",
                        `${item.benchmark.execution_time.gpu_total_ms.toFixed(4)} ms`,
                        "text-blue-400",
                      ],
                      [
                        "Compute Speedup",
                        `${item.benchmark.speedup.computation.toFixed(2)}×`,
                        item.benchmark.speedup.computation >= 1
                          ? "text-primary-light"
                          : "text-cpu",
                      ],
                      [
                        "End-to-End Speedup",
                        `${item.benchmark.speedup.end_to_end.toFixed(2)}×`,
                        item.benchmark.speedup.end_to_end >= 1
                          ? "text-primary-light"
                          : "text-cpu",
                      ],
                    ].map(([label, value, color]) => (

                      <div
                        key={label}
                        className="rounded-xl border border-border bg-background p-4"
                      >

                        <p className="text-xs text-muted">
                          {label}
                        </p>

                        <p className={`mt-2 font-semibold ${color}`}>
                          {value}
                        </p>

                      </div>

                    ))}

                  </div>

                )}


                {/* Single Device Metrics */}

                {!item.benchmark && item.performance?.[item.device] && (

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">

                    <MetricsCard
                      title="Execution Time"
                      value={
                        item.performance[item.device].execution_time_ms
                      }
                      unit="ms"
                      decimals={4}
                      icon={Clock}
                      variant={
                        item.device === "cpu" ? "cpu" : "gpu"
                      }
                      description={
                        item.device === "gpu"
                          ? "Including memory transfers"
                          : "Single-threaded CPU"
                      }
                    />

                    <MetricsCard
                      title="Throughput"
                      value={
                        item.performance[item.device].throughput_mpps
                      }
                      unit="MP/s"
                      variant={
                        item.device === "cpu" ? "cpu" : "gpu"
                      }
                    />

                  </div>

                )}

              </div>

            ))}


            {/* Failed Images */}

            {result.errors.length > 0 && (

              <div className="card border-red-500/20">

                <h3 className="mb-5 flex items-center gap-3 font-semibold text-red-400">

                  <AlertCircle size={23} />

                  Failed Images

                </h3>

                <div className="space-y-3">

                  {result.errors.map((item, index) => (

                    <div
                      key={index}
                      className="rounded-xl border border-red-500/20 bg-red-500/5 p-4"
                    >

                      <p className="text-sm font-semibold">
                        {item.filename}
                      </p>

                      <p className="mt-2 text-xs text-red-400">
                        {item.error}
                      </p>

                    </div>

                  ))}

                </div>

              </div>

            )}


            {/* Report Downloads */}

            {benchmarkResults.length > 0 && (

              <div className="card">

                <h3 className="mb-3 text-xl font-semibold">
                  Export Batch Reports
                </h3>

                <p className="mb-6 text-sm text-muted">
                  Download combined performance results for all
                  successfully benchmarked images.
                </p>

                <div className="flex flex-wrap gap-3">

                  <Button
                    icon={FileSpreadsheet}
                    loading={downloading}
                    onClick={() =>
                      handleReportDownload("csv")
                    }
                  >
                    Download CSV
                  </Button>

                  <Button
                    variant="secondary"
                    icon={FileJson}
                    disabled={downloading}
                    onClick={() =>
                      handleReportDownload("json")
                    }
                  >
                    Download JSON
                  </Button>

                </div>

              </div>

            )}

          </div>

        )}


        {/* Processing Information */}

        <div className="mt-8 rounded-xl border border-border bg-surface p-5">

          <h3 className="mb-2 text-sm font-semibold">
            Batch Processing Information
          </h3>

          <p className="text-xs leading-relaxed text-muted">
            Images are processed individually within each batch
            request to manage memory usage. GPU parallelism occurs
            within each image operation. Total batch time includes
            processing, benchmarking, validation, and image saving.
          </p>

        </div>

      </section>

    </>
  );
}

export default BatchProcessing;