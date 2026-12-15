import { useState, useEffect } from "react";

import {
  Cpu,
  Microchip,
  MemoryStick,
  ArrowRight,
  ArrowLeft,
  ArrowLeftRight,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  Info,
  Zap,
} from "lucide-react";

import Button from "../common/Button";


const resolutions = [
  { label: "480p", width: 640, height: 480 },
  { label: "720p", width: 1280, height: 720 },
  { label: "1080p", width: 1920, height: 1080 },
  { label: "1440p", width: 2560, height: 1440 },
  { label: "4K", width: 3840, height: 2160 },
];


const stages = [
  {
    title: "Image in System RAM",
    description:
      "The input image is converted into a PyTorch tensor in CPU memory.",
  },
  {
    title: "Host-to-Device Transfer",
    description:
      "The input tensor is transferred from system RAM to GPU VRAM.",
  },
  {
    title: "GPU Computation",
    description:
      "CUDA kernels execute the selected image processing operation.",
  },
  {
    title: "Device-to-Host Transfer",
    description:
      "The processed tensor is transferred from GPU VRAM back to system RAM.",
  },
  {
    title: "Processing Completed",
    description:
      "The output tensor is converted into a downloadable image.",
  },
];


function MemoryTransfer() {

  const [resolution, setResolution] = useState(2);
  const [bandwidth, setBandwidth] = useState(12);
  const [stage, setStage] = useState(0);
  const [running, setRunning] = useState(false);

  const { width, height } = resolutions[resolution];

  const channels = 3;
  const bytesPerValue = 4; // Float32

  const totalPixels = width * height;

  const tensorBytes =
    totalPixels * channels * bytesPerValue;

  const tensorMB = tensorBytes / 1_000_000;

  // Estimated transfer time in milliseconds
  const transferTime =
    (tensorBytes / (bandwidth * 1_000_000_000)) * 1000;

  const roundTripTime = transferTime * 2;

  const completed = stage === stages.length - 1;

  const progress =
    (stage / (stages.length - 1)) * 100;


  // Simulation progression

  useEffect(() => {

    if (!running || completed) return;

    const timer = setTimeout(() => {

      const next = stage + 1;

      setStage(next);

      if (next === stages.length - 1) {
        setRunning(false);
      }

    }, 1500);

    return () => clearTimeout(timer);

  }, [stage, running, completed]);


  const handleStart = () => {

    if (completed) {
      setStage(0);
    }

    setRunning(true);
  };


  const handleReset = () => {
    setRunning(false);
    setStage(0);
  };


  return (
    <div className="card">

      {/* Header */}

      <div className="mb-6 flex items-center gap-3">

        <div className="rounded-xl bg-primary/10 p-3">

          <ArrowLeftRight
            size={26}
            className="text-primary"
          />

        </div>

        <div>
          <h2 className="text-xl font-semibold">
            CPU–GPU Memory Transfer
          </h2>

          <p className="mt-1 text-xs text-muted">
            Explore data movement between RAM and VRAM
          </p>
        </div>

      </div>


      {/* Configuration */}

      <div className="mb-6 grid gap-4 md:grid-cols-2">

        <div className="rounded-xl border border-border bg-background p-5">

          <label
            htmlFor="memory-resolution"
            className="mb-3 block text-sm font-semibold"
          >
            Image Resolution
          </label>

          <select
            id="memory-resolution"
            value={resolution}
            disabled={running}
            onChange={(event) => {
              setResolution(Number(event.target.value));
              handleReset();
            }}
            className="input-field"
          >

            {resolutions.map((item, index) => (

              <option key={item.label} value={index}>
                {item.label} — {item.width} × {item.height}
              </option>

            ))}

          </select>

        </div>


        <div className="rounded-xl border border-border bg-background p-5">

          <div className="mb-4 flex justify-between gap-3">

            <label
              htmlFor="transfer-bandwidth"
              className="text-sm font-semibold"
            >
              Assumed Transfer Bandwidth
            </label>

            <span className="font-semibold text-primary-light">
              {bandwidth} GB/s
            </span>

          </div>

          <input
            id="transfer-bandwidth"
            type="range"
            min="1"
            max="32"
            value={bandwidth}
            disabled={running}
            onChange={(event) =>
              setBandwidth(Number(event.target.value))
            }
            className="w-full accent-[#76b900]"
          />

          <div className="mt-2 flex justify-between text-xs text-muted">

            <span>1 GB/s</span>
            <span>32 GB/s</span>

          </div>

        </div>

      </div>


      {/* Memory Transfer Visualization */}

      <div className="rounded-2xl border border-border bg-background p-5 md:p-8">

        <div className="grid items-center gap-6 md:grid-cols-[1fr_auto_1fr]">

          {/* CPU and RAM */}

          <div
            className={`
              rounded-2xl border p-6 text-center
              transition-all duration-500
              ${
                stage === 0 || stage === 4
                  ? "border-cpu bg-cpu/10 glow-cpu"
                  : "border-border bg-surface"
              }
            `}
          >

            <Cpu
              size={48}
              className="mx-auto text-cpu"
            />

            <h3 className="mt-4 text-lg font-semibold">
              CPU
            </h3>

            <div className="mt-5 rounded-xl border border-cpu/20 bg-cpu/5 p-4">

              <MemoryStick
                size={30}
                className="mx-auto text-cpu"
              />

              <p className="mt-3 text-sm font-semibold">
                System RAM
              </p>

              <p className="mt-2 text-xs text-muted">
                Host Memory
              </p>

              <div className="mt-4 grid grid-cols-8 gap-1.5">

                {Array.from({ length: 24 }).map((_, index) => (

                  <div
                    key={index}
                    className={`
                      aspect-square rounded-sm
                      transition-colors duration-500
                      ${
                        stage === 0 || stage === 4
                          ? "bg-cpu"
                          : "bg-cpu/15"
                      }
                    `}
                  />

                ))}

              </div>

            </div>

          </div>


          {/* Transfer Direction */}

          <div className="flex flex-col items-center gap-4">

            <div
              className={`
                rounded-xl border p-3
                transition-all duration-500
                ${
                  stage === 1
                    ? "animate-pulse border-blue-500 bg-blue-500/20"
                    : "border-border bg-surface"
                }
              `}
            >

              <ArrowRight
                size={32}
                className={`rotate-90 md:rotate-0 ${
                  stage === 1
                    ? "text-blue-400"
                    : "text-muted/40"
                }`}
              />

            </div>

            <span className="text-xs font-medium text-muted">
              CPU ↔ GPU
            </span>

            <div
              className={`
                rounded-xl border p-3
                transition-all duration-500
                ${
                  stage === 3
                    ? "animate-pulse border-blue-500 bg-blue-500/20"
                    : "border-border bg-surface"
                }
              `}
            >

              <ArrowLeft
                size={32}
                className={`rotate-90 md:rotate-0 ${
                  stage === 3
                    ? "text-blue-400"
                    : "text-muted/40"
                }`}
              />

            </div>

          </div>


          {/* GPU and VRAM */}

          <div
            className={`
              rounded-2xl border p-6 text-center
              transition-all duration-500
              ${
                stage === 2
                  ? "border-primary bg-primary/10 glow-green"
                  : "border-border bg-surface"
              }
            `}
          >

            <Microchip
              size={48}
              className={`mx-auto text-primary ${
                stage === 2 ? "animate-pulse" : ""
              }`}
            />

            <h3 className="mt-4 text-lg font-semibold">
              GPU
            </h3>

            <div className="mt-5 rounded-xl border border-primary/20 bg-primary/5 p-4">

              <MemoryStick
                size={30}
                className="mx-auto text-primary"
              />

              <p className="mt-3 text-sm font-semibold">
                GPU VRAM
              </p>

              <p className="mt-2 text-xs text-muted">
                Device Memory
              </p>

              <div className="mt-4 grid grid-cols-8 gap-1.5">

                {Array.from({ length: 24 }).map((_, index) => (

                  <div
                    key={index}
                    className={`
                      aspect-square rounded-sm
                      transition-colors duration-500
                      ${
                        stage === 2 || stage === 3
                          ? "bg-primary"
                          : "bg-primary/15"
                      }
                      ${stage === 2 ? "animate-pulse" : ""}
                    `}
                  />

                ))}

              </div>

            </div>

          </div>

        </div>

      </div>


      {/* Current Stage */}

      <div className="mt-6 rounded-xl border border-primary/20 bg-primary/5 p-5">

        <div className="flex items-center gap-3">

          {completed ? (
            <CheckCircle2
              size={24}
              className="text-primary"
            />
          ) : (
            <Zap size={24} className="text-primary" />
          )}

          <h3 className="font-semibold text-primary-light">
            {stages[stage].title}
          </h3>

        </div>

        <p className="mt-3 text-sm leading-relaxed text-muted">
          {stages[stage].description}
        </p>

      </div>


      {/* Progress */}

      <div className="mt-6">

        <div className="mb-3 flex justify-between text-xs text-muted">

          <span>Transfer Workflow Progress</span>

          <span>{progress.toFixed(0)}%</span>

        </div>

        <div
          role="progressbar"
          aria-label="Memory transfer workflow progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          className="h-3 overflow-hidden rounded-full bg-background"
        >

          <div
            className="h-full rounded-full bg-primary transition-all duration-500"
            style={{ width: `${progress}%` }}
          />

        </div>

      </div>


      {/* Transfer Metrics */}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

        {[
          {
            label: "Total Pixels",
            value: totalPixels.toLocaleString(),
          },
          {
            label: "Tensor Size",
            value: `${tensorMB.toFixed(2)} MB`,
          },
          {
            label: "Estimated One-way Transfer",
            value: `${transferTime.toFixed(3)} ms`,
          },
          {
            label: "Estimated Round-trip Transfer",
            value: `${roundTripTime.toFixed(3)} ms`,
          },
        ].map((metric) => (

          <div
            key={metric.label}
            className="rounded-xl border border-border bg-background p-5"
          >

            <p className="text-xs text-muted">
              {metric.label}
            </p>

            <p className="mt-3 break-words text-2xl font-bold text-primary-light">
              {metric.value}
            </p>

          </div>

        ))}

      </div>


      {/* Controls */}

      <div className="mt-6 flex flex-wrap gap-3">

        <Button
          icon={running ? Pause : Play}
          onClick={() =>
            running ? setRunning(false) : handleStart()
          }
          className="flex-1"
        >
          {running
            ? "Pause Simulation"
            : completed
              ? "Restart Simulation"
              : "Start Simulation"}
        </Button>

        <Button
          variant="secondary"
          icon={RotateCcw}
          onClick={handleReset}
        >
          Reset
        </Button>

      </div>


      {/* Transfer Formula */}

      <div className="mt-6 rounded-xl border border-border bg-background p-5">

        <h3 className="mb-4 font-semibold">
          Memory Transfer Calculations
        </h3>

        <div className="space-y-3 font-mono text-xs leading-relaxed text-primary-light">

          <p>
            Tensor Size = Width × Height × Channels × 4 bytes
          </p>

          <p>
            Transfer Time = Tensor Size / Bandwidth
          </p>

          <p>
            GPU Total Time = Input Transfer + Computation + Output Transfer
          </p>

        </div>

      </div>


      {/* Explanation */}

      <div className="mt-6 flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/5 p-5">

        <Info
          size={22}
          className="shrink-0 text-primary"
        />

        <div>

          <h3 className="mb-2 font-semibold text-primary-light">
            Understanding Transfer Overhead
          </h3>

          <p className="text-xs leading-relaxed text-muted">
            GPU computation can be faster than CPU computation,
            but transferring tensors between RAM and VRAM adds
            additional overhead. For smaller workloads, this
            overhead may make CPU processing faster overall.
          </p>

          <p className="mt-3 text-xs leading-relaxed text-muted">
            This simulation assumes RGB Float32 tensors with equal
            input and output sizes. Transfer times are theoretical
            estimates based on the selected bandwidth, not actual
            hardware measurements. Real measurements are available
            in the Processing Lab and Benchmarks pages.
          </p>

        </div>

      </div>

    </div>
  );
}

export default MemoryTransfer;