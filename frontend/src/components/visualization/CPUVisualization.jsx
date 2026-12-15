import { useState, useEffect } from "react";

import {
  Cpu,
  Play,
  Pause,
  RotateCcw,
  StepForward,
  CheckCircle2,
} from "lucide-react";

import Button from "../common/Button";

const TOTAL_PIXELS = 48;

function CPUVisualization() {

  const [processed, setProcessed] = useState(0);
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(5);

  const progress = (processed / TOTAL_PIXELS) * 100;
  const completed = processed === TOTAL_PIXELS;


  // Sequential processing simulation
  useEffect(() => {

    if (!running || completed) return;

    const timer = setTimeout(() => {

      const next = processed + 1;

      setProcessed(next);

      if (next === TOTAL_PIXELS) {
        setRunning(false);
      }

    }, 1000 / speed);

    return () => clearTimeout(timer);

  }, [running, processed, speed, completed]);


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
      Math.min(previous + 1, TOTAL_PIXELS)
    );
  };


  return (
    <div className="card">

      {/* Header */}

      <div className="mb-6 flex items-center gap-3">

        <div className="rounded-xl bg-cpu/10 p-3">
          <Cpu size={26} className="text-cpu" />
        </div>

        <div>
          <h2 className="text-xl font-semibold">
            Sequential CPU Processing
          </h2>

          <p className="mt-1 text-xs text-muted">
            Single-threaded execution simulation
          </p>
        </div>

      </div>


      {/* CPU Core */}

      <div className="mb-6 flex flex-col items-center rounded-xl border border-cpu/20 bg-cpu/5 p-6">

        <div
          className={`
            flex h-20 w-20 items-center justify-center
            rounded-2xl border border-cpu/30 bg-cpu/10
            ${running ? "animate-pulse" : ""}
          `}
        >

          <Cpu size={42} className="text-cpu" />

        </div>

        <h3 className="mt-4 font-semibold text-cpu">
          CPU Processing Thread
        </h3>

        <p className="mt-2 text-xs text-muted">
          {completed
            ? "Processing completed"
            : running
              ? `Processing pixel ${processed + 1}`
              : "Waiting for execution"}
        </p>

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
              index === processed && running;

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
                      ? "border-cpu bg-cpu text-black"
                      : isActive
                        ? "animate-pulse border-cpu bg-cpu/40 text-white"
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
            <span className="h-3 w-3 rounded-sm bg-surface-light border border-border" />
            Pending
          </span>

          <span className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-sm bg-cpu/40" />
            Processing
          </span>

          <span className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-sm bg-cpu" />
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

          <span className="font-semibold text-cpu">
            {progress.toFixed(1)}%
          </span>

        </div>

        <div
          role="progressbar"
          aria-label="CPU processing progress"
          aria-valuenow={processed}
          aria-valuemin={0}
          aria-valuemax={TOTAL_PIXELS}
          className="h-3 overflow-hidden rounded-full bg-background"
        >

          <div
            className="h-full rounded-full bg-cpu transition-all duration-200"
            style={{ width: `${progress}%` }}
          />

        </div>

        <p className="mt-3 text-xs text-muted">
          Processed pixels: {processed} / {TOTAL_PIXELS}
        </p>

      </div>


      {/* Simulation Speed */}

      <div className="mt-6 rounded-xl border border-border bg-background p-4">

        <div className="mb-3 flex justify-between text-sm">

          <label
            htmlFor="cpu-speed"
            className="text-muted"
          >
            Simulation Speed
          </label>

          <span className="font-medium text-cpu">
            {speed} pixels/sec
          </span>

        </div>

        <input
          id="cpu-speed"
          type="range"
          min="1"
          max="20"
          value={speed}
          onChange={(event) =>
            setSpeed(Number(event.target.value))
          }
          className="w-full accent-[#f59e0b]"
        />

      </div>


      {/* Controls */}

      <div className="mt-6 flex flex-wrap gap-3">

        <Button
          icon={running ? Pause : Play}
          onClick={() =>
            running ? setRunning(false) : handleStart()
          }
          className="flex-1 !bg-cpu !text-black hover:!bg-amber-400"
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
        <div className="mt-5 flex items-center gap-3 rounded-xl border border-cpu/20 bg-cpu/10 p-4 text-sm text-cpu">

          <CheckCircle2 size={20} />

          All 48 pixels processed successfully.

        </div>
      )}


      {/* Explanation */}

      <div className="mt-6 border-t border-border pt-5">

        <h3 className="mb-2 text-sm font-semibold">
          How It Works
        </h3>

        <p className="text-xs leading-relaxed text-muted">
          This simplified simulation demonstrates sequential
          processing by handling one pixel at a time. Real CPU
          implementations may also use vectorized instructions
          and multiple cores. Actual execution times are measured
          separately by the benchmarking engine.
        </p>

      </div>

    </div>
  );
}

export default CPUVisualization;