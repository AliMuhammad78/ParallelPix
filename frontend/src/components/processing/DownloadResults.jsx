import { useState } from "react";

import {
  Download,
  Cpu,
  Microchip,
  FileSpreadsheet,
  FileJson,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

import Button from "../common/Button";

import {
  downloadImage,
  downloadReport,
  getErrorMessage,
} from "../../services/api";


function DownloadResults({ result }) {

  const [downloading, setDownloading] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");


  // Handle downloads
  const handleDownload = async (type) => {

    if (!result || downloading) return;

    setDownloading(type);
    setError("");
    setSuccess("");

    try {

      if (type === "cpu" || type === "gpu") {

        await downloadImage(
          result.outputs[type].url,
          `parallelpix_${result.operation}_${type}.png`
        );

      } else {

        await downloadReport(
          result.benchmark,
          type
        );

      }

      setSuccess("Download initiated successfully.");

    } catch (error) {

      setError(getErrorMessage(error));

    } finally {

      setDownloading(null);

    }
  };


  const options = [
    {
      id: "cpu",
      title: "CPU Processed Image",
      description: "Download CPU-generated output",
      format: "PNG",
      icon: Cpu,
      color: "text-cpu",
      background: "bg-cpu/10",
      available: Boolean(result?.outputs?.cpu?.url),
    },
    {
      id: "gpu",
      title: "GPU Processed Image",
      description: "Download GPU-generated output",
      format: "PNG",
      icon: Microchip,
      color: "text-primary",
      background: "bg-primary/10",
      available: Boolean(result?.outputs?.gpu?.url),
    },
    {
      id: "csv",
      title: "CSV Benchmark Report",
      description: "Performance metrics for Excel and analysis",
      format: "CSV",
      icon: FileSpreadsheet,
      color: "text-emerald-400",
      background: "bg-emerald-500/10",
      available: Boolean(result?.benchmark),
    },
    {
      id: "json",
      title: "JSON Benchmark Report",
      description: "Complete structured benchmark data",
      format: "JSON",
      icon: FileJson,
      color: "text-blue-400",
      background: "bg-blue-500/10",
      available: Boolean(result?.benchmark),
    },
  ];


  return (
    <div className="card">

      {/* Header */}

      <div className="mb-6 flex items-center gap-3">

        <div className="rounded-xl bg-primary/10 p-3">
          <Download size={23} className="text-primary" />
        </div>

        <div>
          <h2 className="text-xl font-semibold">
            Download Results
          </h2>

          <p className="mt-1 text-xs text-muted">
            Export processed images and performance reports
          </p>
        </div>

      </div>


      {/* Download Options */}

      <div className="grid gap-4 md:grid-cols-2">

        {options.map((option) => {

          const Icon = option.icon;

          return (
            <div
              key={option.id}
              className={`
                rounded-xl border border-border
                bg-background p-4 transition-colors
                ${option.available
                  ? "hover:border-primary/40"
                  : "opacity-60"}
              `}
            >

              <div className="mb-4 flex items-start gap-3">

                <div
                  className={`shrink-0 rounded-xl p-3 ${option.background}`}
                >
                  <Icon
                    size={23}
                    className={option.color}
                  />
                </div>

                <div className="min-w-0 flex-1">

                  <h3 className="text-sm font-semibold text-white">
                    {option.title}
                  </h3>

                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {option.description}
                  </p>

                </div>

                <span className="rounded-md border border-border px-2 py-1 text-[10px] font-medium text-muted">
                  {option.format}
                </span>

              </div>

              <Button
                variant="secondary"
                size="sm"
                fullWidth
                icon={Download}
                loading={downloading === option.id}
                disabled={
                  !option.available || downloading !== null
                }
                onClick={() => handleDownload(option.id)}
              >
                {option.available
                  ? `Download ${option.format}`
                  : "Not Available"}
              </Button>

            </div>
          );
        })}

      </div>


      {/* Information */}

      {!result?.benchmark && (
        <p className="mt-5 text-xs leading-relaxed text-muted">
          Benchmark reports are available after processing an
          image in CPU and GPU comparison mode.
        </p>
      )}


      {/* Success Message */}

      {success && !error && (
        <div
          role="status"
          className="mt-5 flex items-center gap-3 rounded-xl border border-primary/20 bg-primary/10 p-4 text-sm text-primary-light"
        >
          <CheckCircle2 size={19} className="shrink-0" />
          {success}
        </div>
      )}


      {/* Error Message */}

      {error && (
        <div
          role="alert"
          className="mt-5 flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400"
        >
          <AlertCircle size={19} className="shrink-0" />
          {error}
        </div>
      )}

    </div>
  );
}

export default DownloadResults;