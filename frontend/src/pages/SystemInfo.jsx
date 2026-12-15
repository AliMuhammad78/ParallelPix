import { useState, useEffect } from "react";

import {
  Monitor,
  Cpu,
  Microchip,
  MemoryStick,
  Activity,
  Layers,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Terminal,
  HardDrive,
  Info,
} from "lucide-react";

import PageHeader from "../components/common/PageHeader";
import Button from "../components/common/Button";
import Loader from "../components/common/Loader";
import MetricsCard from "../components/performance/MetricsCard";

import {
  getHardwareInfo,
  getErrorMessage,
} from "../services/api";


// ================= REUSABLE DETAILS =================

function DetailRow({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-border py-4 last:border-0">

      <span className="text-sm text-muted">
        {label}
      </span>

      <span className="max-w-[65%] break-words text-right text-sm font-medium text-white">
        {value ?? "N/A"}
      </span>

    </div>
  );
}


// ================= USAGE BAR =================

function UsageBar({
  title,
  percent,
  used,
  total,
  color = "bg-primary",
}) {

  const percentage = Math.max(
    0,
    Math.min(100, Number(percent) || 0)
  );

  return (
    <div className="rounded-xl border border-border bg-background p-5">

      <div className="mb-4 flex items-center justify-between gap-3">

        <h3 className="text-sm font-semibold">
          {title}
        </h3>

        <span className="font-semibold tabular-nums">
          {percentage.toFixed(1)}%
        </span>

      </div>

      <div
        role="progressbar"
        aria-label={title}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percentage}
        className="h-3 overflow-hidden rounded-full bg-surface-light"
      >

        <div
          className={`h-full rounded-full transition-all duration-700 ${color}`}
          style={{ width: `${percentage}%` }}
        />

      </div>

      {used != null && total != null && (

        <div className="mt-3 flex justify-between gap-3 text-xs text-muted">

          <span>{used} GiB used</span>

          <span>{total} GiB total</span>

        </div>

      )}

    </div>
  );
}


// ================= MAIN PAGE =================

function SystemInfo() {

  const [hardware, setHardware] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);
  const [refreshCount, setRefreshCount] = useState(0);


  // Retrieve hardware information

  useEffect(() => {

    let active = true;

    const fetchHardware = async () => {

      setLoading(true);
      setError("");

      try {

        const data = await getHardwareInfo();

        if (!active) return;

        setHardware(data);
        setLastUpdated(new Date());

      } catch (error) {

        if (active) {
          setError(getErrorMessage(error));
        }

      } finally {

        if (active) {
          setLoading(false);
        }

      }
    };

    fetchHardware();

    return () => {
      active = false;
    };

  }, [refreshCount]);


  const handleRefresh = () => {
    setRefreshCount((previous) => previous + 1);
  };


  const cpu = hardware?.cpu;
  const gpu = hardware?.gpu;
  const ram = hardware?.ram;
  const system = hardware?.system;


  const formatCudnnVersion = (version) => {

    if (!version) return "N/A";

    const major = Math.floor(version / 10000);
    const minor = Math.floor((version % 10000) / 100);
    const patch = version % 100;

    return `${major}.${minor}.${patch}`;
  };


  return (
    <>

      {/* Page Header */}

      <PageHeader
        title="System Information"
        description="Explore the hardware specifications, computing environment, CUDA capabilities, and memory resources powering ParallelPix."
        icon={Monitor}
        badge="Hardware Dashboard"
        actions={
          <Button
            icon={RefreshCw}
            loading={loading}
            onClick={handleRefresh}
          >
            Refresh Information
          </Button>
        }
      />


      <section className="container-custom py-10 md:py-14">


        {/* Error State */}

        {error && (

          <div
            role="alert"
            className="mb-6 flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-5 text-sm text-red-400"
          >

            <AlertCircle size={23} className="shrink-0" />

            {error}

          </div>

        )}


        {/* Loading State */}

        {loading && !hardware && (

          <div className="card">

            <Loader
              message="Detecting System Hardware..."
              description="Retrieving CPU, GPU, memory, and CUDA information from the backend."
              size="lg"
            />

          </div>

        )}


        {/* Hardware Dashboard */}

        {hardware && (

          <div className="space-y-6 animate-fade-in">


            {/* Connection Status */}

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-surface p-4">

              <div className="flex items-center gap-3">

                <CheckCircle2
                  size={21}
                  className={
                    error ? "text-amber-400" : "text-primary"
                  }
                />

                <span className="text-sm font-medium">

                  {error
                    ? "Showing last available information"
                    : "Hardware Information Retrieved"}

                </span>

              </div>

              <span className="text-xs text-muted">

                Last updated:{" "}

                {lastUpdated?.toLocaleTimeString()}

              </span>

            </div>


            {/* Overview Metrics */}

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

              <MetricsCard
                title="Logical CPU Cores"
                value={cpu.logical_cores}
                decimals={0}
                icon={Cpu}
                variant="cpu"
                description="Available logical processors"
              />

              <MetricsCard
                title="System RAM"
                value={ram.total_gb}
                unit="GiB"
                icon={MemoryStick}
                variant="info"
                description="Memory accessible to the backend"
              />

              <MetricsCard
                title="GPU VRAM"
                value={gpu.total_vram_gb}
                unit="GiB"
                icon={Microchip}
                variant="gpu"
                description="Total GPU device memory"
              />

              <MetricsCard
                title="CUDA Availability"
                value={gpu.available ? "Enabled" : "Disabled"}
                icon={Activity}
                variant={gpu.available ? "success" : "danger"}
                description="GPU computing support"
              />

            </div>


            {/* CPU and GPU Information */}

            <div className="grid items-start gap-6 lg:grid-cols-2">


              {/* CPU Information */}

              <div className="card border-cpu/20">

                <div className="mb-6 flex items-center gap-4">

                  <div className="rounded-2xl bg-cpu/10 p-4">

                    <Cpu size={32} className="text-cpu" />

                  </div>

                  <div>

                    <h2 className="text-xl font-semibold">
                      Central Processing Unit
                    </h2>

                    <p className="mt-1 text-xs text-muted">
                      CPU specifications and execution details
                    </p>

                  </div>

                </div>

                <div className="mb-4 rounded-xl border border-cpu/20 bg-cpu/5 p-5">

                  <p className="text-xs text-muted">
                    Processor
                  </p>

                  <h3 className="mt-3 text-lg font-bold text-cpu">
                    {cpu.name}
                  </h3>

                </div>

                <DetailRow
                  label="Physical Cores"
                  value={cpu.physical_cores}
                />

                <DetailRow
                  label="Logical Cores"
                  value={cpu.logical_cores}
                />

                <DetailRow
                  label="PyTorch CPU Threads"
                  value={cpu.threads_used}
                />

                <DetailRow
                  label="Architecture"
                  value={cpu.architecture}
                />

                <DetailRow
                  label="Current CPU Usage"
                  value={`${cpu.usage_percent}%`}
                />

                <div className="mt-5">

                  <UsageBar
                    title="CPU Utilization"
                    percent={cpu.usage_percent}
                    color="bg-cpu"
                  />

                </div>

                <p className="mt-5 text-xs leading-relaxed text-muted">
                  ParallelPix uses a single-threaded CPU baseline
                  for its performance benchmarks.
                </p>

              </div>


              {/* GPU Information */}

              <div className="card border-primary/20">

                <div className="mb-6 flex items-center gap-4">

                  <div className="rounded-2xl bg-primary/10 p-4">

                    <Microchip
                      size={32}
                      className="text-primary"
                    />

                  </div>

                  <div>

                    <h2 className="text-xl font-semibold">
                      Graphics Processing Unit
                    </h2>

                    <p className="mt-1 text-xs text-muted">
                      CUDA device specifications
                    </p>

                  </div>

                </div>


                {gpu.available ? (

                  <>

                    <div className="mb-4 rounded-xl border border-primary/20 bg-primary/5 p-5">

                      <div className="flex items-center gap-2 text-xs text-primary-light">

                        <span className="h-2 w-2 rounded-full bg-primary" />

                        CUDA GPU Detected

                      </div>

                      <h3 className="mt-3 text-lg font-bold text-primary-light">
                        {gpu.name}
                      </h3>

                    </div>

                    <DetailRow
                      label="CUDA Devices"
                      value={gpu.device_count}
                    />

                    <DetailRow
                      label="CUDA Version"
                      value={gpu.cuda_version}
                    />

                    <DetailRow
                      label="cuDNN Version"
                      value={formatCudnnVersion(gpu.cudnn_version)}
                    />

                    <DetailRow
                      label="Compute Capability"
                      value={gpu.compute_capability}
                    />

                    <DetailRow
                      label="Streaming Multiprocessors"
                      value={gpu.multiprocessors}
                    />

                    <DetailRow
                      label="Total VRAM"
                      value={`${gpu.total_vram_gb} GiB`}
                    />

                    <div className="mt-5">

                      <UsageBar
                        title="GPU Memory Usage"
                        percent={gpu.vram_usage_percent}
                        used={gpu.used_vram_gb}
                        total={gpu.total_vram_gb}
                      />

                    </div>

                  </>

                ) : (

                  <div className="rounded-xl border border-amber-500/20 bg-amber-500/10 p-5">

                    <AlertCircle
                      size={30}
                      className="mb-4 text-amber-400"
                    />

                    <h3 className="font-semibold text-amber-400">
                      CUDA GPU Unavailable
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      No compatible CUDA device was detected.
                      CPU image processing remains available.
                    </p>

                  </div>

                )}

              </div>

            </div>


            {/* Memory Information */}

            <div className="grid items-start gap-6 lg:grid-cols-2">


              {/* System RAM */}

              <div className="card">

                <div className="mb-6 flex items-center gap-3">

                  <div className="rounded-xl bg-blue-500/10 p-3">

                    <MemoryStick
                      size={26}
                      className="text-blue-400"
                    />

                  </div>

                  <div>

                    <h2 className="text-xl font-semibold">
                      System Memory
                    </h2>

                    <p className="mt-1 text-xs text-muted">
                      RAM allocation and availability
                    </p>

                  </div>

                </div>

                <UsageBar
                  title="RAM Utilization"
                  percent={ram.usage_percent}
                  used={ram.used_gb}
                  total={ram.total_gb}
                  color="bg-blue-500"
                />

                <div className="mt-5">

                  <DetailRow
                    label="Total RAM"
                    value={`${ram.total_gb} GiB`}
                  />

                  <DetailRow
                    label="Used RAM"
                    value={`${ram.used_gb} GiB`}
                  />

                  <DetailRow
                    label="Available RAM"
                    value={`${ram.available_gb} GiB`}
                  />

                </div>

              </div>


              {/* GPU Memory */}

              <div className="card">

                <div className="mb-6 flex items-center gap-3">

                  <div className="rounded-xl bg-primary/10 p-3">

                    <HardDrive
                      size={26}
                      className="text-primary"
                    />

                  </div>

                  <div>

                    <h2 className="text-xl font-semibold">
                      GPU Memory
                    </h2>

                    <p className="mt-1 text-xs text-muted">
                      VRAM and PyTorch memory allocation
                    </p>

                  </div>

                </div>


                {gpu.available ? (

                  <>

                    <UsageBar
                      title="VRAM Utilization"
                      percent={gpu.vram_usage_percent}
                      used={gpu.used_vram_gb}
                      total={gpu.total_vram_gb}
                    />

                    <div className="mt-5">

                      <DetailRow
                        label="Total VRAM"
                        value={`${gpu.total_vram_gb} GiB`}
                      />

                      <DetailRow
                        label="Used VRAM"
                        value={`${gpu.used_vram_gb} GiB`}
                      />

                      <DetailRow
                        label="Free VRAM"
                        value={`${gpu.free_vram_gb} GiB`}
                      />

                      <DetailRow
                        label="PyTorch Allocated Memory"
                        value={`${gpu.pytorch_allocated_gb} GiB`}
                      />

                      <DetailRow
                        label="PyTorch Reserved Memory"
                        value={`${gpu.pytorch_reserved_gb} GiB`}
                      />

                    </div>

                  </>

                ) : (

                  <p className="rounded-xl border border-dashed border-border bg-background p-6 text-center text-sm text-muted">
                    GPU memory information is unavailable.
                  </p>

                )}

              </div>

            </div>


            {/* Software Environment */}

            <div className="card">

              <div className="mb-6 flex items-center gap-3">

                <div className="rounded-xl bg-primary/10 p-3">

                  <Terminal
                    size={26}
                    className="text-primary"
                  />

                </div>

                <div>

                  <h2 className="text-xl font-semibold">
                    Software Environment
                  </h2>

                  <p className="mt-1 text-xs text-muted">
                    Backend runtime and computing libraries
                  </p>

                </div>

              </div>


              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

                {[
                  {
                    label: "Operating System",
                    value: system.os,
                  },
                  {
                    label: "Execution Environment",
                    value: system.is_wsl ? "WSL" : "Native",
                  },
                  {
                    label: "Python Version",
                    value: system.python_version,
                  },
                  {
                    label: "PyTorch Version",
                    value: system.pytorch_version,
                  },
                  {
                    label: "CUDA Version",
                    value: gpu.cuda_version || "Unavailable",
                  },
                  {
                    label: "cuDNN Version",
                    value: formatCudnnVersion(gpu.cudnn_version),
                  },
                ].map((item) => (

                  <div
                    key={item.label}
                    className="rounded-xl border border-border bg-background p-5 transition-colors hover:border-primary/30"
                  >

                    <div className="mb-4 flex items-center gap-2">

                      <Layers
                        size={17}
                        className="text-primary"
                      />

                      <p className="text-xs text-muted">
                        {item.label}
                      </p>

                    </div>

                    <p className="break-words text-lg font-semibold text-primary-light">
                      {item.value}
                    </p>

                  </div>

                ))}

              </div>

              <div className="mt-5 rounded-xl border border-border bg-background p-5">

                <p className="mb-3 text-xs text-muted">
                  Operating System Kernel
                </p>

                <p className="break-all font-mono text-sm">
                  {system.os_release}
                </p>

              </div>

            </div>


            {/* Information Note */}

            <div className="flex items-start gap-4 rounded-xl border border-primary/20 bg-primary/5 p-5">

              <Info
                size={23}
                className="shrink-0 text-primary"
              />

              <div>

                <h3 className="mb-2 font-semibold text-primary-light">
                  About Hardware Measurements
                </h3>

                <p className="text-xs leading-relaxed text-muted">
                  All hardware information is retrieved from the
                  system running the FastAPI backend. Memory
                  statistics represent a snapshot at the time
                  of the request. GPU memory usage does not
                  represent GPU computational utilization.
                  When running inside WSL, CPU and RAM information
                  reflects the resources visible to WSL.
                </p>

              </div>

            </div>

          </div>

        )}

      </section>

    </>
  );
}

export default SystemInfo;