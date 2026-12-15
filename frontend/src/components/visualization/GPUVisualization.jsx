import { useState, useEffect } from "react";

import {
  Microchip,
  Play,
  Pause,
  RotateCcw,
  StepForward,
  CheckCircle2,
  Layers,
} from "lucide-react";

import Button from "../common/Button";

const TOTAL_PIXELS = 48;

function GPUVisualization() {

  const [processed, setProcessed] = useState(0);
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(5);
  const [threads, setThreads] = useState(8);

  const progress = (processed / TOTAL_PIXELS) * 100;
  const completed = processed === TOTAL_PIXELS;

  const totalSteps = Math.ceil(TOTAL_PIXELS / threads);


  // Parallel processing simulation

  useEffect(() => {

    if (!running || completed) return;

    const timer = setTimeout(() => {

      const next = Math.min(
        processed + threads,
        TOTAL_PIXELS
      );

      setProcessed(next);

      if (next === TOTAL_PIXELS) {
        setRunning(false);
      }

    }, 1000 / speed);

    return () => clearTimeout(timer);

  }, [running, processed, speed, threads, completed]);


  const handleStart = () => {

    if (completed) {
      setProcessed(0);
    }

    setRunning(true);
  };


  const handleReset = () => {
    setRunning(false);
    setProcessed(0);
  };


  const handleStep = () => {

    setRunning(false);

    setProcessed((previous) =>
      Math.min(previous + threads, TOTAL_PIXELS)
    );
  };


  const handleThreadChange = (value) => {

    setRunning(false);
    setProcessed(0);
    setThreads(value);
  };


  return (
    <div className="card">

      {/* Header */}

      <div className="mb-6 flex items-center gap-3">

        <div className="rounded-xl bg-primary/10 p-3">
          <Microchip size={26} className="text-primary" />
        </div>

        <div>
          <h2 className="text-xl font-semibold">
            Parallel GPU Processing
          </h2>

          <p className="mt-1 text-xs text-muted">
            Multi-threaded execution simulation
          </p>
        </div>

      </div>


      {/* GPU Processing Threads */}

      <div className="mb-6 rounded-xl border border-primary/20 bg-primary/5 p-6">

        <div className="mb-5 flex justify-center">

          <div
            className={`
              flex h-20 w-20 items-center justify-center
              rounded-2xl border border-primary/30
              bg-primary/10
              ${running ? "animate-pulse" : ""}
            `}
          >
            <Microchip
              size={42}
              className="text-primary"
            />
          </div>

        </div>

        <h3 className="text-center font-semibold text-primary-light">
          GPU Processing Threads
        </h3>

        <p className="mt-2 text-center text-xs text-muted">

          {completed
            ? "Processing completed"
            : running
              ? `Processing ${Math.min(
                  threads,
                  TOTAL_PIXELS - processed
                )} pixels concurrently`
              : "Waiting for execution"}

        </p>


        {/* Thread Indicators */}

        <div className="mx-auto mt-5 grid max-w-xs grid-cols-8 gap-2">

          {Array.from({ length: threads }).map((_, index) => (

            <div
              key={index}
              title={`Thread ${index + 1}`}
              className={`
                flex aspect-square items-center justify-center
                rounded-md border text-[10px] font-medium
                ${
                  running && processed + index < TOTAL_PIXELS
                    ? "animate-pulse border-primary bg-primary text-black"
                    : "border-primary/20 bg-primary/10 text-primary-light"
                }
              `}
            >
              {index + 1}
            </div>

          ))}

        </div>

      </div>


      {/* Pixel Grid */}

      <div className="rounded-xl border border-border bg-background p-5">

        <div className="mb-4 flex items-center justify-between">

          <h3 className="text-sm font-semibold">
            Input Image Pixels
          </h3>

          <span className="text-xs text-muted">
            8 × 6 Grid
          </span>

        </div>

        <div className="grid grid-cols-8 gap-2">

          {Array.from({ length: TOTAL_PIXELS }).map((_, index) => {

            const isProcessed = index < processed;

            const isActive =
              running &&
              index >= processed &&
              index < processed + threads;

            return (
              <div
                key={index}
                title={`Pixel ${index + 1}`}
                className={`
                  flex aspect-square items-center justify-center
                  rounded-md border text-[10px] font-medium
                  transition-all duration-200
                  ${
                    isProcessed
                      ? "border-primary bg-primary text-black"
                      : isActive
                        ? "animate-pulse border-primary bg-primary/40 text-white"
                        : "border-border bg-surface-light text-muted"
                  }
                `}
              >
                {index + 1}
              </div>
            );
          })}

        </div>


        {/* Legend */}

        <div className="mt-5 flex flex-wrap gap-4 text-xs text-muted">

          <span className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-sm border border-border bg-surface-light" />
            Pending
          </span>

          <span className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-sm bg-primary/40" />
            Processing
          </span>

          <span className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-sm bg-primary" />
            Completed
          </span>

        </div>

      </div>


      {/* Progress */}

      <div className="mt-6">

        <div className="mb-3 flex justify-between text-sm">

          <span className="text-muted">
            Processing Progress
          </span>

          <span className="font-semibold text-primary-light">
            {progress.toFixed(1)}%
          </span>

        </div>

        <div
          role="progressbar"
          aria-label="GPU processing progress"
          aria-valuenow={processed}
          aria-valuemin={0}
          aria-valuemax={TOTAL_PIXELS}
          className="h-3 overflow-hidden rounded-full bg-background"
        >

          <div
            className="h-full rounded-full bg-primary transition-all duration-200"
            style={{ width: `${progress}%` }}
          />

        </div>

        <p className="mt-3 text-xs text-muted">
          Processed pixels: {processed} / {TOTAL_PIXELS}
        </p>

      </div>


      {/* Thread Configuration */}

      <div className="mt-6 rounded-xl border border-border bg-background p-4">

        <div className="mb-4 flex items-center gap-2">

          <Layers size={18} className="text-primary" />

          <h3 className="text-sm font-semibold">
            Parallel Thread Configuration
          </h3>

        </div>

        <div className="grid grid-cols-4 gap-2">

          {[2, 4, 8, 16].map((value) => (

            <button
              key={value}
              type="button"
              aria-pressed={threads === value}
              disabled={running}
              onClick={() => handleThreadChange(value)}
              className={`
                rounded-lg border px-3 py-2 text-sm
                transition-colors
                ${
                  threads === value
                    ? "border-primary bg-primary/10 text-primary-light"
                    : "border-border text-muted hover:border-primary"
                }
              `}
            >
              {value}
            </button>

          ))}

        </div>

        <p className="mt-3 text-xs text-muted">
          Pixels processed per step: {threads}
        </p>

      </div>


      {/* Simulation Metrics */}

      <div className="mt-5 grid grid-cols-3 gap-3">

        <div className="rounded-xl border border-border bg-background p-3 text-center">

          <p className="text-xs text-muted">
            Threads
          </p>

          <p className="mt-2 text-xl font-bold text-primary-light">
            {threads}
          </p>

        </div>

        <div className="rounded-xl border border-border bg-background p-3 text-center">

          <p className="text-xs text-muted">
            Total Steps
          </p>

          <p className="mt-2 text-xl font-bold">
            {totalSteps}
          </p>

        </div>

        <div className="rounded-xl border border-border bg-background p-3 text-center">

          <p className="text-xs text-muted">
            Ideal Speedup
          </p>

          <p className="mt-2 text-xl font-bold text-primary-light">
            {(TOTAL_PIXELS / totalSteps).toFixed(1)}×
          </p>

        </div>

      </div>


      {/* Simulation Speed */}

      <div className="mt-6 rounded-xl border border-border bg-background p-4">

        <div className="mb-3 flex justify-between text-sm">

          <label
            htmlFor="gpu-speed"
            className="text-muted"
          >
            Simulation Speed
          </label>

          <span className="font-medium text-primary-light">
            {speed} steps/sec
          </span>

        </div>

        <input
          id="gpu-speed"
          type="range"
          min="1"
          max="20"
          value={speed}
          onChange={(event) =>
            setSpeed(Number(event.target.value))
          }
          className="w-full accent-[#76b900]"
        />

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
            ? "Pause"
            : completed
              ? "Restart"
              : "Start"}
        </Button>

        <Button
          variant="secondary"
          icon={StepForward}
          onClick={handleStep}
          disabled={running || completed}
        >
          Step
        </Button>

        <Button
          variant="secondary"
          icon={RotateCcw}
          onClick={handleReset}
        >
          Reset
        </Button>

      </div>


      {/* Completion Message */}

      {completed && (

        <div className="mt-5 flex items-center gap-3 rounded-xl border border-primary/20 bg-primary/10 p-4 text-sm text-primary-light">

          <CheckCircle2 size={20} className="shrink-0" />

          All 48 pixels processed in {totalSteps} parallel steps.

        </div>

      )}


      {/* Explanation */}

      <div className="mt-6 border-t border-border pt-5">

        <h3 className="mb-2 text-sm font-semibold">
          How It Works
        </h3>

        <p className="text-xs leading-relaxed text-muted">
          This simplified simulation demonstrates data parallelism
          by assigning multiple pixels to different threads during
          each execution step. Increasing the number of threads
          reduces the required number of simulation steps.
          Actual GPU performance depends on hardware, scheduling,
          memory transfers, and computational workload.
        </p>

      </div>

    </div>
  );
}

export default GPUVisualization;