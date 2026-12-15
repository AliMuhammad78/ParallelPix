import {
  Cpu,
  Microchip,
  GitCompareArrows,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const devices = [
  {
    id: "cpu",
    name: "CPU Processing",
    description: "Single-threaded CPU execution.",
    technique: "Sequential Baseline",
    icon: Cpu,
    color: "cpu",
  },
  {
    id: "gpu",
    name: "GPU Processing",
    description: "Accelerated parallel computation using CUDA.",
    technique: "Parallel Execution",
    icon: Microchip,
    color: "primary",
  },
  {
    id: "compare",
    name: "Compare CPU & GPU",
    description: "Execute on both devices and compare performance.",
    technique: "Performance Benchmark",
    icon: GitCompareArrows,
    color: "primary",
  },
];

function DeviceSelector({
  device,
  onDeviceChange,
  gpuAvailable = null,
  gpuName = null,
  disabled = false,
}) {
  return (
    <div className="card">

      {/* Header */}

      <div className="mb-5 flex items-center gap-3">

        <div className="rounded-xl bg-primary/10 p-3">
          <Cpu size={22} className="text-primary" />
        </div>

        <div>
          <h2 className="text-lg font-semibold">
            Computing Device
          </h2>

          <p className="mt-1 text-xs text-muted">
            Select your execution environment
          </p>
        </div>

      </div>


      {/* GPU Status */}

      {gpuAvailable === true && (
        <div className="mb-5 flex items-center gap-3 rounded-xl border border-primary/20 bg-primary/5 p-3">

          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />

          <div className="min-w-0">
            <p className="text-xs font-semibold text-primary-light">
              CUDA GPU Available
            </p>

            <p className="mt-1 text-xs text-muted">
              {gpuName || "NVIDIA CUDA Device"}
            </p>
          </div>

        </div>
      )}

      {gpuAvailable === false && (
        <div className="mb-5 flex items-center gap-3 rounded-xl border border-amber-500/20 bg-amber-500/10 p-3 text-xs text-amber-400">

          <AlertCircle size={18} className="shrink-0" />

          GPU unavailable. CPU processing is still supported.

        </div>
      )}

      {gpuAvailable === null && (
        <p className="mb-5 text-xs text-muted">
          GPU availability has not been verified.
        </p>
      )}


      {/* Device Options */}

      <div
        role="group"
        aria-label="Computing device"
        className="space-y-3"
      >

        {devices.map((item) => {

          const Icon = item.icon;

          const selected = device === item.id;

          const unavailable =
            item.id !== "cpu" && gpuAvailable === false;

          const isCPU = item.color === "cpu";

          const selectedStyle = isCPU
            ? "border-cpu bg-cpu/10"
            : "border-primary bg-primary/10";

          const iconStyle = isCPU
            ? "bg-cpu/10 text-cpu"
            : "bg-primary/10 text-primary";

          return (
            <button
              key={item.id}
              type="button"
              disabled={disabled || unavailable}
              aria-pressed={selected}
              onClick={() => onDeviceChange(item.id)}
              className={`
                flex w-full items-start gap-4
                rounded-xl border p-4 text-left
                transition-all duration-300
                ${
                  selected
                    ? selectedStyle
                    : "border-border bg-background hover:border-primary/40"
                }
              `}
            >

              {/* Device Icon */}

              <div className={`shrink-0 rounded-xl p-3 ${iconStyle}`}>
                <Icon size={24} />
              </div>


              {/* Device Information */}

              <div className="min-w-0 flex-1">

                <h3 className="font-semibold text-white">
                  {item.name}
                </h3>

                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {item.description}
                </p>

                <span
                  className={`
                    mt-3 inline-block rounded-md
                    border border-border bg-background
                    px-2 py-1 text-[10px] font-medium
                    ${isCPU ? "text-cpu" : "text-primary-light"}
                  `}
                >
                  {unavailable ? "Unavailable" : item.technique}
                </span>

              </div>


              {/* Selection Indicator */}

              {selected ? (
                <CheckCircle2
                  size={21}
                  className={`shrink-0 ${
                    isCPU ? "text-cpu" : "text-primary"
                  }`}
                />
              ) : (
                <span className="h-5 w-5 shrink-0 rounded-full border border-border" />
              )}

            </button>
          );
        })}

      </div>


      {/* Comparison Note */}

      {device === "compare" && (
        <div className="mt-5 rounded-xl border border-primary/20 bg-primary/5 p-4">

          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-primary-light">

            <GitCompareArrows size={17} />

            Comparison Mode

          </div>

          <p className="text-xs leading-relaxed text-muted">
            The same operation will execute on both CPU and GPU.
            Results include execution time, speedup, throughput,
            memory transfer overhead, and output accuracy.
          </p>

        </div>
      )}

    </div>
  );
}

export default DeviceSelector;