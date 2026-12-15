import {
  SlidersHorizontal,
  Palette,
  Maximize,
  ScanLine,
  CheckCircle2,
} from "lucide-react";

const operations = [
  {
    id: "grayscale",
    name: "Grayscale Conversion",
    description: "Convert RGB images into grayscale intensity values.",
    technique: "Tensor Operations",
    icon: Palette,
  },
  {
    id: "resize",
    name: "Image Resizing",
    description: "Change image dimensions using bilinear interpolation.",
    technique: "Interpolation",
    icon: Maximize,
  },
  {
    id: "edge",
    name: "Edge Detection",
    description: "Extract image boundaries using a 2D convolution filter.",
    technique: "CNN Conv2D",
    icon: ScanLine,
  },
];

function OperationSelector({
  operation,
  onOperationChange,
  width,
  height,
  onWidthChange,
  onHeightChange,
  disabled = false,
}) {
  return (
    <div className="card">

      {/* Header */}

      <div className="mb-5 flex items-center gap-3">

        <div className="rounded-xl bg-primary/10 p-3">
          <SlidersHorizontal
            size={22}
            className="text-primary"
          />
        </div>

        <div>
          <h2 className="text-lg font-semibold">
            Processing Operation
          </h2>

          <p className="mt-1 text-xs text-muted">
            Choose an image processing technique
          </p>
        </div>

      </div>


      {/* Operation Options */}

      <div
        role="group"
        aria-label="Processing operation"
        className="space-y-3"
      >

        {operations.map((item) => {

          const Icon = item.icon;
          const selected = operation === item.id;

          return (
            <button
              key={item.id}
              type="button"
              disabled={disabled}
              aria-pressed={selected}
              onClick={() => onOperationChange(item.id)}
              className={`
                flex w-full items-start gap-4
                rounded-xl border p-4 text-left
                transition-all duration-300
                ${
                  selected
                    ? "border-primary bg-primary/10"
                    : "border-border bg-background hover:border-primary/40"
                }
              `}
            >

              <div
                className={`
                  shrink-0 rounded-xl p-3
                  ${
                    selected
                      ? "bg-primary/20 text-primary"
                      : "bg-surface-light text-muted"
                  }
                `}
              >
                <Icon size={23} />
              </div>

              <div className="min-w-0 flex-1">

                <h3 className="font-semibold text-white">
                  {item.name}
                </h3>

                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {item.description}
                </p>

                <span className="mt-3 inline-block rounded-md border border-border bg-background px-2 py-1 text-[10px] font-medium text-primary-light">
                  {item.technique}
                </span>

              </div>

              {selected ? (
                <CheckCircle2
                  size={21}
                  className="shrink-0 text-primary"
                />
              ) : (
                <span className="h-5 w-5 shrink-0 rounded-full border border-border" />
              )}

            </button>
          );
        })}

      </div>


      {/* Resize Configuration */}

      {operation === "resize" && (

        <div className="mt-5 rounded-xl border border-primary/20 bg-background p-4 animate-fade-in">

          <h3 className="mb-4 text-sm font-semibold">
            Output Dimensions
          </h3>

          <div className="grid grid-cols-2 gap-4">

            <div>
              <label
                htmlFor="resize-width"
                className="mb-2 block text-xs text-muted"
              >
                Width (px)
              </label>

              <input
                id="resize-width"
                type="number"
                min="1"
                step="1"
                value={width}
                disabled={disabled}
                onChange={(event) =>
                  onWidthChange(event.target.value)
                }
                className="input-field"
              />
            </div>

            <div>
              <label
                htmlFor="resize-height"
                className="mb-2 block text-xs text-muted"
              >
                Height (px)
              </label>

              <input
                id="resize-height"
                type="number"
                min="1"
                step="1"
                value={height}
                disabled={disabled}
                onChange={(event) =>
                  onHeightChange(event.target.value)
                }
                className="input-field"
              />
            </div>

          </div>


          {/* Resolution Presets */}

          <p className="mb-3 mt-5 text-xs text-muted">
            Quick Presets
          </p>

          <div className="flex flex-wrap gap-2">

            {[
              [256, 256],
              [512, 512],
              [1024, 1024],
              [1280, 720],
              [1920, 1080],
              [3840, 2160],
            ].map(([w, h]) => (

              <button
                key={`${w}-${h}`}
                type="button"
                disabled={disabled}
                onClick={() => {
                  onWidthChange(w);
                  onHeightChange(h);
                }}
                className={`
                  rounded-lg border px-3 py-2
                  text-xs transition-colors
                  ${
                    Number(width) === w &&
                    Number(height) === h
                      ? "border-primary bg-primary/10 text-primary-light"
                      : "border-border text-muted hover:border-primary hover:text-white"
                  }
                `}
              >
                {w} × {h}
              </button>

            ))}

          </div>

          <p className="mt-4 text-xs text-muted">
            Interpolation: Bilinear
          </p>

          <p className="mt-1 text-xs text-muted">
            Maximum output: 8,294,400 pixels
          </p>

        </div>

      )}

    </div>
  );
}

export default OperationSelector;