import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  Workflow,
  Monitor,
  Server,
  Cpu,
  Microchip,
  ArrowDown,
  ArrowRight,
  Image as ImageIcon,
  Layers,
  Database,
  Code2,
  Zap,
  BarChart3,
  Network,
  CheckCircle2,
  ArrowLeftRight,
  FileJson,
  Download,
  Info,
} from "lucide-react";

import PageHeader from "../components/common/PageHeader";


const technologies = [
  {
    name: "React.js",
    category: "Frontend",
    description:
      "Component-based user interface and interactive dashboards.",
    color: "#61dafb",
    icon: Code2,
  },
  {
    name: "Vite",
    category: "Development",
    description:
      "Frontend development server, module bundling and API proxy.",
    color: "#a78bfa",
    icon: Zap,
  },
  {
    name: "Tailwind CSS",
    category: "Styling",
    description:
      "Responsive layouts and consistent visual design.",
    color: "#38bdf8",
    icon: Layers,
  },
  {
    name: "FastAPI",
    category: "Backend",
    description:
      "REST API endpoints for processing, benchmarking and hardware information.",
    color: "#2dd4bf",
    icon: Server,
  },
  {
    name: "PyTorch",
    category: "Computing Engine",
    description:
      "Tensor operations, interpolation and CNN-style convolution.",
    color: "#ee4c2c",
    icon: Cpu,
  },
  {
    name: "NVIDIA CUDA",
    category: "GPU Computing",
    description:
      "Hardware-accelerated parallel execution on NVIDIA GPUs.",
    color: "#76b900",
    icon: Microchip,
  },
  {
    name: "Pillow & NumPy",
    category: "Image Handling",
    description:
      "Image decoding, tensor preparation and output conversion.",
    color: "#facc15",
    icon: ImageIcon,
  },
  {
    name: "Recharts",
    category: "Data Visualization",
    description:
      "Interactive performance charts and benchmark visualization.",
    color: "#60a5fa",
    icon: BarChart3,
  },
];


const endpoints = [
  {
    method: "GET",
    path: "/api/health",
    description: "Check backend and GPU availability",
  },
  {
    method: "GET",
    path: "/api/hardware/",
    description: "Retrieve hardware and software information",
  },
  {
    method: "POST",
    path: "/api/processing/",
    description: "Process an individual image",
  },
  {
    method: "POST",
    path: "/api/batch/",
    description: "Process multiple uploaded images",
  },
  {
    method: "POST",
    path: "/api/benchmark/",
    description: "Benchmark five image resolutions",
  },
  {
    method: "POST",
    path: "/api/benchmark/report/",
    description: "Generate CSV or JSON benchmark reports",
  },
];


const pipeline = [
  {
    title: "Image Upload",
    description: "User selects an image and processing configuration.",
    icon: ImageIcon,
  },
  {
    title: "Input Validation",
    description: "Validate image format, file size and dimensions.",
    icon: CheckCircle2,
  },
  {
    title: "Tensor Conversion",
    description: "Convert RGB pixels into normalized Float32 tensors.",
    icon: Layers,
  },
  {
    title: "Device Execution",
    description: "Execute the selected PyTorch operation on CPU or GPU.",
    icon: Cpu,
  },
  {
    title: "Performance Measurement",
    description: "Measure execution time and calculate performance metrics.",
    icon: BarChart3,
  },
  {
    title: "Output Generation",
    description: "Convert processed tensors into PNG images and return results.",
    icon: Download,
  },
];


function ArchitectureNode({
  icon: Icon,
  title,
  subtitle,
  items = [],
  variant = "default",
}) {

  const styles = {
    default: {
      border: "border-border",
      background: "bg-background",
      icon: "text-white",
      iconBackground: "bg-white/5",
    },

    cpu: {
      border: "border-cpu/30",
      background: "bg-cpu/5",
      icon: "text-cpu",
      iconBackground: "bg-cpu/10",
    },

    gpu: {
      border: "border-primary/30",
      background: "bg-primary/5",
      icon: "text-primary",
      iconBackground: "bg-primary/10",
    },

    blue: {
      border: "border-blue-500/30",
      background: "bg-blue-500/5",
      icon: "text-blue-400",
      iconBackground: "bg-blue-500/10",
    },
  };

  const style = styles[variant] || styles.default;

  return (
    <div
      className={`
        rounded-2xl border p-6 text-center
        transition-all duration-300
        hover:-translate-y-1
        ${style.border}
        ${style.background}
      `}
    >

      <div
        className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl ${style.iconBackground}`}
      >
        <Icon size={28} className={style.icon} />
      </div>

      <h3 className="text-lg font-semibold">
        {title}
      </h3>

      <p className="mt-2 text-xs leading-relaxed text-muted">
        {subtitle}
      </p>

      {items.length > 0 && (

        <div className="mt-4 flex flex-wrap justify-center gap-2">

          {items.map((item) => (

            <span
              key={item}
              className="rounded-md border border-border bg-surface px-2.5 py-1.5 text-[11px] text-muted"
            >
              {item}
            </span>

          ))}

        </div>

      )}

    </div>
  );
}


function Connector({ label }) {
  return (
    <div className="flex flex-col items-center gap-2 py-4">

      <ArrowDown size={25} className="text-primary" />

      {label && (
        <span className="rounded-md border border-border bg-background px-3 py-1.5 text-xs text-muted">
          {label}
        </span>
      )}

    </div>
  );
}


function Architecture() {
  return (
    <>

      {/* Page Header */}

      <PageHeader
        title="System Architecture"
        description="Explore the software architecture, computing engines, data flow, and technologies behind ParallelPix."
        icon={Workflow}
        badge="Technical Overview"
      />


      <section className="container-custom space-y-10 py-10 md:py-14">

        {/* Architecture Diagram */}

        <div className="card">

          <div className="mb-8 flex items-center gap-3">

            <div className="rounded-xl bg-primary/10 p-3">
              <Network size={26} className="text-primary" />
            </div>

            <div>
              <h2 className="text-xl font-semibold">
                Application Architecture
              </h2>

              <p className="mt-1 text-xs text-muted">
                Complete frontend-to-computing-engine workflow
              </p>
            </div>

          </div>


          <div className="rounded-2xl border border-border bg-background grid-background p-5 md:p-10">

            <div className="mx-auto max-w-4xl">

              {/* Frontend */}

              <ArchitectureNode
                icon={Monitor}
                title="React Frontend"
                subtitle="User interaction, configuration and result visualization"
                items={[
                  "Image Upload",
                  "Processing Lab",
                  "Charts",
                  "Visualization",
                ]}
                variant="blue"
              />

              <Connector label="HTTP / REST API" />


              {/* Backend */}

              <ArchitectureNode
                icon={Server}
                title="FastAPI Backend"
                subtitle="Request handling, validation and response generation"
                items={[
                  "Processing API",
                  "Benchmark API",
                  "Batch API",
                  "Hardware API",
                ]}
              />

              <Connector label="Image → Float32 Tensor" />


              {/* Processing Engine */}

              <ArchitectureNode
                icon={Layers}
                title="PyTorch Processing Engine"
                subtitle="Shared image processing algorithms executed on the selected device"
                items={[
                  "Grayscale",
                  "Bilinear Interpolation",
                  "Conv2D",
                ]}
              />


              {/* Branching */}

              <div className="grid grid-cols-2 gap-5">

                <Connector label="CPU" />
                <Connector label="CUDA" />

              </div>


              {/* CPU and GPU */}

              <div className="grid gap-5 md:grid-cols-2">

                <ArchitectureNode
                  icon={Cpu}
                  title="CPU Engine"
                  subtitle="Single-threaded PyTorch execution baseline"
                  items={[
                    "System RAM",
                    "CPU Tensor Operations",
                  ]}
                  variant="cpu"
                />

                <ArchitectureNode
                  icon={Microchip}
                  title="GPU Engine"
                  subtitle="Parallel computation using NVIDIA CUDA kernels"
                  items={[
                    "GPU VRAM",
                    "CUDA Kernels",
                    "cuDNN",
                  ]}
                  variant="gpu"
                />

              </div>


              <Connector label="Processed Tensors" />


              {/* Benchmark Engine */}

              <ArchitectureNode
                icon={BarChart3}
                title="Performance & Validation Engine"
                subtitle="Measure actual execution times and compare numerical outputs"
                items={[
                  "Execution Time",
                  "Speedup",
                  "Throughput",
                  "Output Accuracy",
                ]}
              />


              <Connector label="JSON Data + Image URLs" />


              {/* Final Results */}

              <ArchitectureNode
                icon={Monitor}
                title="Results Dashboard"
                subtitle="Display processed images, performance metrics and downloadable reports"
                items={[
                  "Image Comparison",
                  "Performance Charts",
                  "CSV Reports",
                  "JSON Reports",
                ]}
                variant="gpu"
              />

            </div>

          </div>

          <p className="mt-5 text-center text-xs leading-relaxed text-muted">
            The frontend communicates with FastAPI, while all
            actual CPU and GPU computation occurs on the backend.
            Performance comparison and validation are performed
            when comparison mode or benchmarking is selected.
          </p>

        </div>


        {/* Processing Pipeline */}

        <div className="card">

          <h2 className="mb-3 text-xl font-semibold">
            Image Processing Pipeline
          </h2>

          <p className="mb-7 text-sm text-muted">
            Follow an image through the application, from upload
            to final output.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {pipeline.map((step, index) => {

              const Icon = step.icon;

              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.08,
                  }}
                  className="rounded-xl border border-border bg-background p-5 transition-colors hover:border-primary/40"
                >

                  <div className="mb-5 flex items-center justify-between">

                    <div className="rounded-xl bg-primary/10 p-3">
                      <Icon size={24} className="text-primary" />
                    </div>

                    <span className="text-3xl font-bold text-white/10">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                  </div>

                  <h3 className="font-semibold">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-xs leading-relaxed text-muted">
                    {step.description}
                  </p>

                </motion.div>
              );
            })}

          </div>

        </div>


        {/* Computing Algorithms */}

        <div className="card">

          <h2 className="mb-3 text-xl font-semibold">
            Image Processing Algorithms
          </h2>

          <p className="mb-6 text-sm text-muted">
            Identical operations are used on both CPU and GPU.
          </p>

          <div className="grid gap-5 lg:grid-cols-3">

            {/* Grayscale */}

            <div className="rounded-xl border border-border bg-background p-5">

              <span className="badge mb-4">
                Tensor Operations
              </span>

              <h3 className="text-lg font-semibold">
                Grayscale Conversion
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                Calculate pixel intensity using weighted red,
                green and blue channel values.
              </p>

              <div className="mt-5 overflow-x-auto rounded-lg border border-border bg-surface p-4 font-mono text-xs text-primary-light">
                Gray = 0.299R + 0.587G + 0.114B
              </div>

              <p className="mt-4 text-xs text-muted">
                Implementation: PyTorch tensor multiplication
                and channel summation.
              </p>

            </div>


            {/* Resizing */}

            <div className="rounded-xl border border-border bg-background p-5">

              <span className="badge mb-4">
                Interpolation
              </span>

              <h3 className="text-lg font-semibold">
                Image Resizing
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                Estimate output pixel values using weighted
                contributions from neighboring input pixels.
              </p>

              <div className="mt-5 overflow-x-auto rounded-lg border border-border bg-surface p-4 font-mono text-xs text-primary-light">
                F.interpolate(mode="bilinear")
              </div>

              <p className="mt-4 text-xs text-muted">
                Implementation: PyTorch bilinear interpolation.
              </p>

            </div>


            {/* Edge Detection */}

            <div className="rounded-xl border border-border bg-background p-5">

              <span className="badge mb-4">
                CNN Conv2D
              </span>

              <h3 className="text-lg font-semibold">
                Edge Detection
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                Extract edges through a fixed Laplacian
                convolution kernel.
              </p>

              <div className="mx-auto mt-5 grid max-w-36 grid-cols-3 gap-1.5">

                {[0, -1, 0, -1, 4, -1, 0, -1, 0].map(
                  (value, index) => (

                    <div
                      key={index}
                      className={`
                        flex aspect-square items-center
                        justify-center rounded-md border
                        font-mono text-sm font-semibold
                        ${
                          value === 4
                            ? "border-primary/30 bg-primary/20 text-primary-light"
                            : "border-border bg-surface text-muted"
                        }
                      `}
                    >
                      {value}
                    </div>

                  )
                )}

              </div>

              <p className="mt-4 text-xs text-muted">
                Implementation: PyTorch Conv2D with replicate
                padding and absolute-value clipping.
              </p>

            </div>

          </div>

        </div>


        {/* Memory Architecture */}

        <div className="card">

          <div className="mb-6 flex items-center gap-3">

            <div className="rounded-xl bg-primary/10 p-3">
              <ArrowLeftRight size={25} className="text-primary" />
            </div>

            <div>

              <h2 className="text-xl font-semibold">
                CPU–GPU Memory Architecture
              </h2>

              <p className="mt-1 text-xs text-muted">
                Host and device memory communication
              </p>

            </div>

          </div>


          <div className="grid items-center gap-5 md:grid-cols-[1fr_auto_1fr]">

            <ArchitectureNode
              icon={Database}
              title="Host Memory"
              subtitle="System RAM containing input and output tensors"
              items={["CPU", "Float32 Tensors"]}
              variant="cpu"
            />

            <div className="flex flex-col items-center gap-3 py-4">

              <ArrowLeftRight
                size={32}
                className="rotate-90 text-blue-400 md:rotate-0"
              />

              <span className="text-xs text-muted">
                Data Transfer
              </span>

            </div>

            <ArchitectureNode
              icon={Microchip}
              title="Device Memory"
              subtitle="GPU VRAM containing tensors for parallel execution"
              items={["CUDA", "GPU Kernels"]}
              variant="gpu"
            />

          </div>


          <div className="mt-6 rounded-xl border border-border bg-background p-5">

            <p className="font-mono text-sm leading-relaxed text-primary-light">
              GPU Total Time = Input Transfer + Computation +
              Output Transfer
            </p>

            <p className="mt-3 text-xs leading-relaxed text-muted">
              ParallelPix measures computation-only and
              transfer-inclusive GPU execution separately
              to demonstrate the impact of communication overhead.
            </p>

          </div>

        </div>


        {/* Technology Stack */}

        <div className="card">

          <h2 className="mb-3 text-xl font-semibold">
            Technology Stack
          </h2>

          <p className="mb-7 text-sm text-muted">
            Technologies used across the application layers.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {technologies.map((technology) => {

              const Icon = technology.icon;

              return (
                <div
                  key={technology.name}
                  className="rounded-xl border border-border bg-background p-5 transition-colors hover:border-primary/40"
                >

                  <div
                    className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: `${technology.color}15`,
                      color: technology.color,
                    }}
                  >
                    <Icon size={25} />
                  </div>

                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-muted">
                    {technology.category}
                  </p>

                  <h3 className="font-semibold">
                    {technology.name}
                  </h3>

                  <p className="mt-3 text-xs leading-relaxed text-muted">
                    {technology.description}
                  </p>

                </div>
              );
            })}

          </div>

        </div>


        {/* API Architecture */}

        <div className="card">

          <div className="mb-6 flex items-center gap-3">

            <div className="rounded-xl bg-primary/10 p-3">
              <FileJson size={25} className="text-primary" />
            </div>

            <div>

              <h2 className="text-xl font-semibold">
                REST API Architecture
              </h2>

              <p className="mt-1 text-xs text-muted">
                Communication between frontend and backend
              </p>

            </div>

          </div>


          <div className="overflow-x-auto rounded-xl border border-border">

            <table className="w-full whitespace-nowrap text-left text-sm">

              <thead className="border-b border-border bg-background">

                <tr>

                  {["Method", "Endpoint", "Description"].map(
                    (column) => (

                      <th
                        key={column}
                        scope="col"
                        className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-muted"
                      >
                        {column}
                      </th>

                    )
                  )}

                </tr>

              </thead>

              <tbody className="divide-y divide-border">

                {endpoints.map((endpoint) => (

                  <tr
                    key={endpoint.path}
                    className="hover:bg-white/5"
                  >

                    <td className="px-5 py-4">

                      <span
                        className={`rounded-md px-3 py-1.5 font-mono text-xs font-semibold ${
                          endpoint.method === "GET"
                            ? "bg-blue-500/10 text-blue-400"
                            : "bg-primary/10 text-primary-light"
                        }`}
                      >
                        {endpoint.method}
                      </span>

                    </td>

                    <td className="px-5 py-4 font-mono text-xs text-white">
                      {endpoint.path}
                    </td>

                    <td className="px-5 py-4 text-sm text-muted">
                      {endpoint.description}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

          <p className="mt-5 text-xs leading-relaxed text-muted">
            API requests are forwarded through the Vite proxy
            to the FastAPI server. Processed images are served
            through the backend's static output directory.
            No database is required.
          </p>

        </div>


        {/* Technical Scope */}

        <div className="flex items-start gap-4 rounded-2xl border border-primary/20 bg-primary/5 p-6">

          <Info size={25} className="shrink-0 text-primary" />

          <div>

            <h3 className="font-semibold text-primary-light">
              Implementation Scope
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-muted">
              ParallelPix demonstrates shared-memory and
              GPU-accelerated parallel computing on a single host.
              PyTorch manages CUDA kernel execution internally.
              CNN-style convolution uses a predefined filter,
              so neural network training is not required.
              The project does not perform distributed computation
              across multiple machines.
            </p>

          </div>

        </div>


        {/* Navigation */}

        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-border bg-surface p-7 md:flex-row md:items-center">

          <div>

            <h2 className="text-xl font-semibold">
              Explore the Architecture in Action
            </h2>

            <p className="mt-2 text-sm text-muted">
              Connect theoretical concepts with actual computation.
            </p>

          </div>

          <div className="flex flex-wrap gap-3">

            <Link
              to="/visualization"
              className="btn-secondary"
            >
              <Layers size={18} />
              Visualizations
            </Link>

            <Link
              to="/processing"
              className="btn-primary"
            >
              Launch Lab
              <ArrowRight size={18} />
            </Link>

          </div>

        </div>

      </section>

    </>
  );
}

export default Architecture;