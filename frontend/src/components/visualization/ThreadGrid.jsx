import { useState } from "react";

import {
  Grid3X3,
  Layers,
  Microchip,
  Info,
  ArrowRight,
} from "lucide-react";


const resolutions = [
  { label: "480p", width: 640, height: 480 },
  { label: "720p", width: 1280, height: 720 },
  { label: "1080p", width: 1920, height: 1080 },
  { label: "1440p", width: 2560, height: 1440 },
  { label: "4K", width: 3840, height: 2160 },
];

const blockSizes = [4, 8, 16, 32];


function ThreadGrid() {

  const [resolution, setResolution] = useState(2);
  const [blockSize, setBlockSize] = useState(16);
  const [selectedBlock, setSelectedBlock] = useState(0);

  const { width, height } = resolutions[resolution];

  // CUDA grid calculations
  const gridX = Math.ceil(width / blockSize);
  const gridY = Math.ceil(height / blockSize);

  const totalBlocks = gridX * gridY;

  const threadsPerBlock = blockSize * blockSize;

  const totalThreads = totalBlocks * threadsPerBlock;

  const totalPixels = width * height;

  const unusedThreads = totalThreads - totalPixels;

  const efficiency = (totalPixels / totalThreads) * 100;


  const metrics = [
    {
      label: "Total Pixels",
      value: totalPixels.toLocaleString(),
    },
    {
      label: "Grid Dimensions",
      value: `${gridX} × ${gridY}`,
    },
    {
      label: "Total Blocks",
      value: totalBlocks.toLocaleString(),
    },
    {
      label: "Threads per Block",
      value: threadsPerBlock.toLocaleString(),
    },
    {
      label: "Total Threads",
      value: totalThreads.toLocaleString(),
    },
    {
      label: "Unused Threads",
      value: unusedThreads.toLocaleString(),
    },
  ];


  return (
    <div className="card">

      {/* Header */}

      <div className="mb-6 flex items-center gap-3">

        <div className="rounded-xl bg-primary/10 p-3">
          <Grid3X3 size={26} className="text-primary" />
        </div>

        <div>
          <h2 className="text-xl font-semibold">
            CUDA Threads, Blocks and Grids
          </h2>

          <p className="mt-1 text-xs text-muted">
            Interactive GPU execution hierarchy
          </p>
        </div>

      </div>


      {/* Configuration */}

      <div className="mb-6 grid gap-5 md:grid-cols-2">

        <div className="rounded-xl border border-border bg-background p-5">

          <label
            htmlFor="grid-resolution"
            className="mb-3 block text-sm font-semibold"
          >
            Image Resolution
          </label>

          <select
            id="grid-resolution"
            value={resolution}
            onChange={(event) =>
              setResolution(Number(event.target.value))
            }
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

          <h3 className="mb-3 text-sm font-semibold">
            Block Dimensions
          </h3>

          <div className="grid grid-cols-4 gap-2">

            {blockSizes.map((size) => (

              <button
                key={size}
                type="button"
                aria-pressed={blockSize === size}
                onClick={() => setBlockSize(size)}
                className={`
                  rounded-lg border px-2 py-3 text-sm
                  transition-colors
                  ${
                    blockSize === size
                      ? "border-primary bg-primary/10 text-primary-light"
                      : "border-border text-muted hover:border-primary"
                  }
                `}
              >
                {size} × {size}
              </button>

            ))}

          </div>

        </div>

      </div>


      {/* Grid and Block Visualization */}

      <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto_1fr]">

        {/* Grid of Blocks */}

        <div className="rounded-2xl border border-border bg-background p-5">

          <div className="mb-4 flex items-center gap-3">

            <Layers size={22} className="text-primary" />

            <div>
              <h3 className="font-semibold">
                CUDA Grid
              </h3>

              <p className="mt-1 text-xs text-muted">
                {gridX} × {gridY} blocks
              </p>
            </div>

          </div>

          <div className="grid grid-cols-6 gap-2">

            {Array.from({ length: 36 }).map((_, index) => (

              <button
                key={index}
                type="button"
                title={`Block ${index + 1}`}
                aria-label={`Select block ${index + 1}`}
                aria-pressed={selectedBlock === index}
                onClick={() => setSelectedBlock(index)}
                className={`
                  flex aspect-square items-center
                  justify-center rounded-lg border
                  text-xs font-medium transition-all
                  ${
                    selectedBlock === index
                      ? "border-primary bg-primary text-black"
                      : "border-primary/20 bg-primary/10 text-primary-light hover:bg-primary/30"
                  }
                `}
              >
                B{index + 1}
              </button>

            ))}

          </div>

          <p className="mt-4 text-center text-xs text-muted">
            Select a representative block to inspect its threads.
          </p>

        </div>


        {/* Connecting Arrow */}

        <div className="flex justify-center">

          <ArrowRight
            size={30}
            className="rotate-90 text-primary lg:rotate-0"
          />

        </div>


        {/* Threads Inside Selected Block */}

        <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5">

          <div className="mb-4 flex items-center gap-3">

            <Microchip size={22} className="text-primary" />

            <div>

              <h3 className="font-semibold">
                Block {selectedBlock + 1}
              </h3>

              <p className="mt-1 text-xs text-muted">
                {blockSize} × {blockSize} threads
              </p>

            </div>

          </div>

          <div
            className="grid gap-[2px] rounded-lg bg-background p-3"
            style={{
              gridTemplateColumns:
                `repeat(${blockSize}, minmax(0, 1fr))`,
            }}
          >

            {Array.from({
              length: threadsPerBlock,
            }).map((_, index) => (

              <div
                key={index}
                title={`Thread (${index % blockSize}, ${Math.floor(index / blockSize)})`}
                className="aspect-square rounded-[2px] bg-primary/60 transition-colors hover:bg-primary-light"
              />

            ))}

          </div>

          <p className="mt-4 text-center text-xs text-muted">
            {threadsPerBlock.toLocaleString()} logical threads
            inside one block.
          </p>

        </div>

      </div>


      {/* Calculated Metrics */}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

        {metrics.map((metric) => (

          <div
            key={metric.label}
            className="rounded-xl border border-border bg-background p-5"
          >

            <p className="text-xs text-muted">
              {metric.label}
            </p>

            <p className="mt-3 break-words text-2xl font-bold text-primary-light tabular-nums">
              {metric.value}
            </p>

          </div>

        ))}

      </div>


      {/* Thread Coverage */}

      <div className="mt-6 rounded-xl border border-border bg-background p-5">

        <div className="mb-3 flex items-center justify-between">

          <h3 className="text-sm font-semibold">
            Useful Thread Percentage
          </h3>

          <span className="font-semibold text-primary-light">
            {efficiency.toFixed(2)}%
          </span>

        </div>

        <div
          role="progressbar"
          aria-label="Useful thread percentage"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={efficiency}
          className="h-3 overflow-hidden rounded-full bg-surface-light"
        >

          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${efficiency}%` }}
          />

        </div>

        <p className="mt-3 text-xs leading-relaxed text-muted">
          {unusedThreads.toLocaleString()} threads fall outside
          the image boundaries and would be skipped using
          boundary checks.
        </p>

      </div>


      {/* Calculation Formulas */}

      <div className="mt-6 rounded-xl border border-border bg-background p-5">

        <div className="mb-4 flex items-center gap-2">

          <Info size={20} className="text-primary" />

          <h3 className="font-semibold">
            CUDA Grid Calculations
          </h3>

        </div>

        <div className="space-y-3 overflow-x-auto font-mono text-xs leading-relaxed text-primary-light">

          <p>
            Grid X = ceil(Image Width / Block Width)
          </p>

          <p>
            Grid Y = ceil(Image Height / Block Height)
          </p>

          <p>
            Total Blocks = Grid X × Grid Y
          </p>

          <p>
            Threads per Block = Block Width × Block Height
          </p>

          <p>
            Total Threads = Total Blocks × Threads per Block
          </p>

          <p>
            Unused Threads = Total Threads − Total Pixels
          </p>

        </div>

      </div>


      {/* Explanation */}

      <div className="mt-6 border-t border-border pt-5">

        <p className="text-xs leading-relaxed text-muted">
          This educational visualization assumes one CUDA thread
          per image pixel. The displayed grid is representative.
          Logical threads are scheduled by the GPU and do not
          necessarily execute simultaneously. Actual PyTorch
          CUDA kernel configurations are managed internally.
          Useful thread percentage represents pixel coverage,
          not hardware utilization or CUDA occupancy.
        </p>

      </div>

    </div>
  );
}

export default ThreadGrid;