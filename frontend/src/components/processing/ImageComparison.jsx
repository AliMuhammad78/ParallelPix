import { useState, useEffect } from "react";

import {
  Image as ImageIcon,
  Cpu,
  Microchip,
  Download,
  GitCompareArrows,
  CheckCircle2,
  AlertCircle,
  Maximize2,
  X,
} from "lucide-react";

import {
  downloadImage,
  getErrorMessage,
} from "../../services/api";


function ImageComparison({ file, result }) {

  const [originalPreview, setOriginalPreview] = useState(null);
  const [expandedImage, setExpandedImage] = useState(null);
  const [downloadError, setDownloadError] = useState("");


  // Create original image preview
  useEffect(() => {

    if (!file) {
      setOriginalPreview(null);
      return;
    }

    const url = URL.createObjectURL(file);

    setOriginalPreview(url);

    return () => URL.revokeObjectURL(url);

  }, [file]);


  // Close expanded image using Escape
  useEffect(() => {

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setExpandedImage(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () =>
      window.removeEventListener("keydown", handleKeyDown);

  }, []);


  // Download processed image
  const handleDownload = async (url, device) => {

    try {

      setDownloadError("");

      await downloadImage(
        url,
        `parallelpix_${result.operation}_${device}.png`
      );

    } catch (error) {

      setDownloadError(getErrorMessage(error));

    }
  };


  // Prepare execution times
  const cpuTime =
    result?.benchmark?.execution_time?.cpu_ms ??
    result?.performance?.cpu?.execution_time_ms;

  const gpuTime =
    result?.benchmark?.execution_time?.gpu_total_ms ??
    result?.performance?.gpu?.execution_time_ms;


  // Prepare image panels
  const images = [
    {
      id: "original",
      title: "Original Image",
      icon: ImageIcon,
      url: originalPreview,
      width: result?.image_info?.width,
      height: result?.image_info?.height,
      color: "text-white",
      border: "border-border",
      background: "bg-white/5",
    },
    {
      id: "cpu",
      title: "CPU Output",
      icon: Cpu,
      url: result?.outputs?.cpu?.url,
      width: result?.outputs?.cpu?.width,
      height: result?.outputs?.cpu?.height,
      time: cpuTime,
      color: "text-cpu",
      border: "border-cpu/20",
      background: "bg-cpu/5",
    },
    {
      id: "gpu",
      title: "GPU Output",
      icon: Microchip,
      url: result?.outputs?.gpu?.url,
      width: result?.outputs?.gpu?.width,
      height: result?.outputs?.gpu?.height,
      time: gpuTime,
      color: "text-primary-light",
      border: "border-primary/20",
      background: "bg-primary/5",
    },
  ];


  const visibleImages = images.filter(
    (image) =>
      image.id === "original" ||
      !result ||
      result.outputs?.[image.id]
  );

  const validation = result?.benchmark?.validation;


  return (
    <div className="card">

      {/* Header */}

      <div className="mb-6 flex items-center gap-3">

        <div className="rounded-xl bg-primary/10 p-3">

          <GitCompareArrows
            size={24}
            className="text-primary"
          />

        </div>

        <div>
          <h2 className="text-xl font-semibold">
            Image Comparison
          </h2>

          <p className="mt-1 text-xs text-muted">
            Compare original and processed image outputs
          </p>
        </div>

      </div>


      {/* Image Panels */}

      <div
        className={`grid gap-5 ${
          visibleImages.length === 3
            ? "md:grid-cols-3"
            : "md:grid-cols-2"
        }`}
      >

        {visibleImages.map((image) => {

          const Icon = image.icon;

          return (
            <div
              key={image.id}
              className={`overflow-hidden rounded-2xl border ${image.border} ${image.background}`}
            >

              {/* Panel Header */}

              <div className="flex items-center justify-between border-b border-border p-4">

                <div className={`flex items-center gap-2 ${image.color}`}>

                  <Icon size={20} />

                  <h3 className="text-sm font-semibold">
                    {image.title}
                  </h3>

                </div>

                {image.url && (
                  <button
                    type="button"
                    aria-label={`Expand ${image.title}`}
                    onClick={() => setExpandedImage(image)}
                    className="rounded-lg p-2 text-muted transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <Maximize2 size={17} />
                  </button>
                )}

              </div>


              {/* Image Display */}

              <div className="flex h-64 items-center justify-center bg-background p-3">

                {image.url ? (

                  <img
                    src={image.url}
                    alt={image.title}
                    className="h-full w-full rounded-lg object-contain"
                  />

                ) : (

                  <div className="text-center">

                    <ImageIcon
                      size={40}
                      className="mx-auto mb-3 text-muted/40"
                    />

                    <p className="text-sm text-muted">
                      {image.id === "original"
                        ? "No image uploaded"
                        : "Awaiting processing"}
                    </p>

                  </div>

                )}

              </div>


              {/* Image Details */}

              <div className="space-y-3 border-t border-border p-4">

                <div className="flex items-center justify-between text-xs">

                  <span className="text-muted">
                    Resolution
                  </span>

                  <span className="font-medium text-white">
                    {image.width && image.height
                      ? `${image.width} × ${image.height}`
                      : "—"}
                  </span>

                </div>

                {image.id !== "original" && (

                  <div className="flex items-center justify-between text-xs">

                    <span className="text-muted">
                      {image.id === "gpu"
                        ? "Total Execution Time"
                        : "Execution Time"}
                    </span>

                    <span className={`font-semibold ${image.color}`}>

                      {image.time != null
                        ? `${image.time.toFixed(4)} ms`
                        : "—"}

                    </span>

                  </div>

                )}


                {/* Download Button */}

                {image.id !== "original" && image.url && (

                  <button
                    type="button"
                    onClick={() =>
                      handleDownload(image.url, image.id)
                    }
                    className="btn-secondary mt-2 w-full px-3 py-2.5 text-xs"
                  >
                    <Download size={16} />

                    Download Image
                  </button>

                )}

              </div>

            </div>
          );
        })}

      </div>


      {/* Output Validation */}

      {validation && (

        <div
          className={`mt-6 flex items-start gap-4 rounded-xl border p-4 ${
            validation.outputs_matched
              ? "border-primary/20 bg-primary/5"
              : "border-red-500/20 bg-red-500/5"
          }`}
        >

          {validation.outputs_matched ? (

            <CheckCircle2
              size={25}
              className="shrink-0 text-primary"
            />

          ) : (

            <AlertCircle
              size={25}
              className="shrink-0 text-red-400"
            />

          )}

          <div>

            <h3
              className={`font-semibold ${
                validation.outputs_matched
                  ? "text-primary-light"
                  : "text-red-400"
              }`}
            >

              {validation.outputs_matched
                ? "CPU and GPU Outputs Matched"
                : "Output Differences Detected"}

            </h3>

            <p className="mt-2 text-xs leading-relaxed text-muted">

              {validation.outputs_matched
                ? "Both computing devices produced numerically equivalent results within the configured tolerance."
                : "The numerical difference between CPU and GPU outputs exceeds the configured tolerance."}

            </p>

            <p className="mt-2 text-xs text-muted">

              Maximum numerical difference:{" "}

              <span className="font-mono text-white">
                {validation.max_difference.toExponential(4)}
              </span>

            </p>

          </div>

        </div>

      )}


      {/* Download Error */}

      {downloadError && (

        <div
          role="alert"
          className="mt-4 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400"
        >
          {downloadError}
        </div>

      )}


      {/* Fullscreen Image Preview */}

      {expandedImage && (

        <div
          role="dialog"
          aria-modal="true"
          aria-label={expandedImage.title}
          onClick={() => setExpandedImage(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-6 backdrop-blur-lg"
        >

          <button
            type="button"
            autoFocus
            aria-label="Close preview"
            onClick={() => setExpandedImage(null)}
            className="absolute right-6 top-6 rounded-xl bg-white/10 p-3 text-white hover:bg-white/20"
          >
            <X size={25} />
          </button>

          <div
            onClick={(event) => event.stopPropagation()}
            className="max-w-6xl text-center"
          >

            <h3 className="mb-5 text-lg font-semibold">
              {expandedImage.title}
            </h3>

            <img
              src={expandedImage.url}
              alt={expandedImage.title}
              className="max-h-[80vh] max-w-full rounded-xl object-contain"
            />

          </div>

        </div>

      )}

    </div>
  );
}

export default ImageComparison;