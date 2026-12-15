import { useState } from "react";

import {
  Layers,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Info,
} from "lucide-react";

import Button from "../common/Button";


const INPUT_IMAGE = [
  [20, 20, 20, 20, 20],
  [20, 200, 200, 200, 20],
  [20, 200, 200, 200, 20],
  [20, 200, 200, 200, 20],
  [20, 20, 20, 20, 20],
];

const KERNEL = [
  [0, -1, 0],
  [-1, 4, -1],
  [0, -1, 0],
];

const SIZE = 5;
const TOTAL_PIXELS = SIZE * SIZE;


// Replicate padding, matching the Python backend
function getPixel(row, col) {

  const r = Math.max(0, Math.min(SIZE - 1, row));
  const c = Math.max(0, Math.min(SIZE - 1, col));

  return INPUT_IMAGE[r][c];
}


// Extract 3 × 3 sliding window
function getWindow(row, col) {

  return Array.from({ length: 3 }, (_, r) =>
    Array.from({ length: 3 }, (_, c) =>
      getPixel(row + r - 1, col + c - 1)
    )
  );
}


// Calculate convolution
function calculateConvolution(row, col) {

  const window = getWindow(row, col);

  const products = window.map((values, r) =>
    values.map((value, c) => value * KERNEL[r][c])
  );

  const sum = products.flat().reduce(
    (total, value) => total + value,
    0
  );

  const output = Math.min(255, Math.abs(sum));

  return {
    window,
    products,
    sum,
    output,
  };
}


function ConvolutionDemo() {

  const [position, setPosition] = useState(0);

  const row = Math.floor(position / SIZE);
  const col = position % SIZE;

  const { window, products, sum, output } =
    calculateConvolution(row, col);


  const featureMap = Array.from(
    { length: SIZE },
    (_, r) =>
      Array.from(
        { length: SIZE },
        (_, c) => calculateConvolution(r, c).output
      )
  );


  return (
    <div className="card">

      {/* Header */}

      <div className="mb-6 flex items-center gap-3">

        <div className="rounded-xl bg-primary/10 p-3">
          <Layers size={26} className="text-primary" />
        </div>

        <div>
          <h2 className="text-xl font-semibold">
            Interactive CNN Convolution
          </h2>

          <p className="mt-1 text-xs text-muted">
            Explore convolution, kernels and feature extraction
          </p>
        </div>

      </div>


      {/* Input Image, Kernel and Feature Map */}

      <div className="grid gap-6 lg:grid-cols-[1fr_auto_0.7fr_auto_1fr] lg:items-center">

        {/* Input Image */}

        <div className="rounded-2xl border border-border bg-background p-5">

          <h3 className="mb-2 text-center font-semibold">
            Input Image
          </h3>

          <p className="mb-5 text-center text-xs text-muted">
            5 × 5 grayscale pixels
          </p>

          <div className="grid grid-cols-5 gap-1.5">

            {INPUT_IMAGE.flat().map((value, index) => {

              const r = Math.floor(index / SIZE);
              const c = index % SIZE;

              const active = index === position;

              const inWindow =
                Math.abs(r - row) <= 1 &&
                Math.abs(c - col) <= 1;

              return (
                <button
                  key={index}
                  type="button"
                  aria-label={`Select pixel ${r + 1}, ${c + 1}: ${value}`}
                  aria-pressed={active}
                  onClick={() => setPosition(index)}
                  style={{
                    backgroundColor:
                      `rgb(${value}, ${value}, ${value})`,
                    color: value > 128 ? "#000" : "#fff",
                  }}
                  className={`
                    flex aspect-square items-center
                    justify-center rounded-md border-2
                    text-xs font-semibold transition-all
                    ${
                      active
                        ? "border-primary ring-2 ring-primary"
                        : inWindow
                          ? "border-primary"
                          : "border-transparent"
                    }
                  `}
                >
                  {value}
                </button>
              );
            })}

          </div>

          <p className="mt-4 text-center text-xs text-primary-light">
            Green outline: current sliding window
          </p>

        </div>


        <div className="flex justify-center">

          <ArrowRight
            size={26}
            className="rotate-90 text-primary lg:rotate-0"
          />

        </div>


        {/* Convolution Kernel */}

        <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5">

          <h3 className="mb-2 text-center font-semibold">
            Convolution Kernel
          </h3>

          <p className="mb-5 text-center text-xs text-muted">
            3 × 3 Laplacian filter
          </p>

          <div className="grid grid-cols-3 gap-2">

            {KERNEL.flat().map((value, index) => (

              <div
                key={index}
                className={`
                  flex aspect-square items-center
                  justify-center rounded-lg border
                  text-lg font-bold
                  ${
                    value > 0
                      ? "border-primary/30 bg-primary/20 text-primary-light"
                      : value < 0
                        ? "border-red-500/30 bg-red-500/10 text-red-400"
                        : "border-border bg-background text-muted"
                  }
                `}
              >
                {value}
              </div>

            ))}

          </div>

          <p className="mt-4 text-center text-xs text-muted">
            Detects changes in pixel intensity
          </p>

        </div>


        <div className="flex justify-center">

          <ArrowRight
            size={26}
            className="rotate-90 text-primary lg:rotate-0"
          />

        </div>


        {/* Output Feature Map */}

        <div className="rounded-2xl border border-border bg-background p-5">

          <h3 className="mb-2 text-center font-semibold">
            Output Feature Map
          </h3>

          <p className="mb-5 text-center text-xs text-muted">
            5 × 5 edge detection output
          </p>

          <div className="grid grid-cols-5 gap-1.5">

            {featureMap.flat().map((value, index) => (

              <button
                key={index}
                type="button"
                aria-label={`Inspect output pixel ${index + 1}: ${value}`}
                aria-pressed={index === position}
                onClick={() => setPosition(index)}
                style={{
                  backgroundColor:
                    `rgb(${value}, ${value}, ${value})`,
                  color: value > 128 ? "#000" : "#fff",
                }}
                className={`
                  flex aspect-square items-center
                  justify-center rounded-md border-2
                  text-xs font-semibold transition-all
                  ${
                    index === position
                      ? "border-primary ring-2 ring-primary"
                      : "border-border"
                  }
                `}
              >
                {value}
              </button>

            ))}

          </div>

          <p className="mt-4 text-center text-xs text-muted">
            Brighter pixels represent stronger edge responses
          </p>

        </div>

      </div>


      {/* Sliding Window Calculation */}

      <div className="mt-8 rounded-2xl border border-border bg-background p-5 md:p-6">

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

          <h3 className="text-lg font-semibold">
            Convolution Calculation
          </h3>

          <span className="badge">
            Pixel ({row + 1}, {col + 1})
          </span>

        </div>


        <div className="grid gap-6 md:grid-cols-3">

          {/* Selected Window */}

          <div>

            <h4 className="mb-4 text-center text-sm font-semibold">
              Selected Window
            </h4>

            <div className="grid grid-cols-3 gap-2">

              {window.flat().map((value, index) => (

                <div
                  key={index}
                  className="flex aspect-square items-center justify-center rounded-lg border border-border bg-surface-light font-mono text-sm"
                >
                  {value}
                </div>

              ))}

            </div>

          </div>


          {/* Element-wise Multiplication */}

          <div>

            <h4 className="mb-4 text-center text-sm font-semibold">
              Element-wise Multiplication
            </h4>

            <div className="grid grid-cols-3 gap-2">

              {window.flat().map((value, index) => (

                <div
                  key={index}
                  className="flex aspect-square items-center justify-center rounded-lg border border-primary/20 bg-primary/5 p-1 text-center font-mono text-xs text-primary-light"
                >
                  {value} × {KERNEL.flat()[index]}
                </div>

              ))}

            </div>

          </div>


          {/* Multiplication Results */}

          <div>

            <h4 className="mb-4 text-center text-sm font-semibold">
              Multiplication Results
            </h4>

            <div className="grid grid-cols-3 gap-2">

              {products.flat().map((value, index) => (

                <div
                  key={index}
                  className={`
                    flex aspect-square items-center
                    justify-center rounded-lg border
                    border-border bg-surface-light
                    font-mono text-sm font-semibold
                    ${
                      value < 0
                        ? "text-red-400"
                        : value > 0
                          ? "text-primary-light"
                          : "text-muted"
                    }
                  `}
                >
                  {value}
                </div>

              ))}

            </div>

          </div>

        </div>


        {/* Final Output Calculation */}

        <div className="mt-6 grid gap-4 sm:grid-cols-3">

          <div className="rounded-xl border border-border bg-surface p-5 text-center">

            <p className="text-xs text-muted">
              Sum of Products
            </p>

            <p className="mt-3 text-2xl font-bold">
              {sum}
            </p>

          </div>

          <div className="rounded-xl border border-border bg-surface p-5 text-center">

            <p className="text-xs text-muted">
              Absolute Value
            </p>

            <p className="mt-3 text-2xl font-bold">
              {Math.abs(sum)}
            </p>

          </div>

          <div className="rounded-xl border border-primary/20 bg-primary/10 p-5 text-center">

            <p className="text-xs text-primary-light">
              Final Pixel Value
            </p>

            <p className="mt-3 text-3xl font-bold text-primary-light">
              {output}
            </p>

          </div>

        </div>

        <p className="mt-4 text-center font-mono text-xs text-muted">
          Output = min(255, |sum(window × kernel)|)
        </p>

      </div>


      {/* Convolution Parameters */}

      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">

        {[
          ["Kernel Size", "3 × 3"],
          ["Stride", "1"],
          ["Padding", "Replicate"],
          ["Output Size", "5 × 5"],
        ].map(([label, value]) => (

          <div
            key={label}
            className="rounded-xl border border-border bg-background p-4 text-center"
          >

            <p className="text-xs text-muted">
              {label}
            </p>

            <p className="mt-2 font-semibold text-primary-light">
              {value}
            </p>

          </div>

        ))}

      </div>


      {/* Progress */}

      <div className="mt-6">

        <div className="mb-3 flex justify-between text-xs text-muted">

          <span>Sliding Window Position</span>

          <span>
            {position + 1} / {TOTAL_PIXELS}
          </span>

        </div>

        <input
          type="range"
          aria-label="Sliding window position"
          min="0"
          max={TOTAL_PIXELS - 1}
          value={position}
          onChange={(event) =>
            setPosition(Number(event.target.value))
          }
          className="w-full accent-[#76b900]"
        />

      </div>


      {/* Navigation Controls */}

      <div className="mt-6 flex flex-wrap gap-3">

        <Button
          variant="secondary"
          icon={ArrowLeft}
          disabled={position === 0}
          onClick={() =>
            setPosition((previous) =>
              Math.max(0, previous - 1)
            )
          }
        >
          Previous
        </Button>

        <Button
          icon={ArrowRight}
          disabled={position === TOTAL_PIXELS - 1}
          onClick={() =>
            setPosition((previous) =>
              Math.min(TOTAL_PIXELS - 1, previous + 1)
            )
          }
          className="flex-1"
        >
          Next Pixel
        </Button>

        <Button
          variant="secondary"
          icon={RotateCcw}
          onClick={() => setPosition(0)}
        >
          Reset
        </Button>

      </div>


      {/* Explanation */}

      <div className="mt-6 flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/5 p-5">

        <Info
          size={22}
          className="shrink-0 text-primary"
        />

        <div>

          <h3 className="mb-2 font-semibold text-primary-light">
            Convolution and Parallel Computing
          </h3>

          <p className="text-xs leading-relaxed text-muted">
            The kernel slides across the input image,
            multiplies corresponding pixel and filter values,
            and sums the results. Since each output pixel
            can be calculated independently, convolution
            is highly suitable for GPU parallel processing.
          </p>

          <p className="mt-3 text-xs leading-relaxed text-muted">
            This demonstration uses a predefined filter,
            rather than a trained CNN. The actual backend
            performs convolution using PyTorch on CPU or CUDA.
            Pixel values are displayed on a 0–255 scale
            instead of the backend's normalized 0–1 scale.
          </p>

        </div>

      </div>

    </div>
  );
}

export default ConvolutionDemo;