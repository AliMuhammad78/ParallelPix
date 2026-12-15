import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  Cpu,
  Microchip,
  Grid3X3,
  Layers,
  ArrowLeftRight,
  Workflow,
  Info,
  ArrowRight,
  BarChart3,
} from "lucide-react";

import { Link } from "react-router-dom";

import PageHeader from "../components/common/PageHeader";

import CPUVisualization from "../components/visualization/CPUVisualization";
import GPUVisualization from "../components/visualization/GPUVisualization";
import ThreadGrid from "../components/visualization/ThreadGrid";
import ConvolutionDemo from "../components/visualization/ConvolutionDemo";
import MemoryTransfer from "../components/visualization/MemoryTransfer";


const tabs = [
  {
    id: "comparison",
    title: "CPU vs GPU",
    description: "Sequential and parallel execution",
    icon: Cpu,
  },
  {
    id: "threads",
    title: "Threads & Blocks",
    description: "CUDA execution hierarchy",
    icon: Grid3X3,
  },
  {
    id: "convolution",
    title: "CNN Convolution",
    description: "Kernels and feature extraction",
    icon: Layers,
  },
  {
    id: "memory",
    title: "Memory Transfer",
    description: "RAM and VRAM communication",
    icon: ArrowLeftRight,
  },
];


function Visualization() {

  const [activeTab, setActiveTab] = useState("comparison");


  return (
    <>

      {/* Page Header */}

      <PageHeader
        title="Parallel Computing Visualization"
        description="Explore how CPUs and GPUs execute image processing operations through interactive simulations, CUDA architecture demonstrations, and CNN convolution."
        icon={Workflow}
        badge="Interactive Learning Environment"
      />


      <section className="container-custom py-10 md:py-14">

        {/* Introduction */}

        <div className="mb-8 flex items-start gap-4 rounded-2xl border border-primary/20 bg-primary/5 p-5">

          <Info
            size={24}
            className="shrink-0 text-primary"
          />

          <div>

            <h2 className="font-semibold text-primary-light">
              Interactive Computing Laboratory
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-muted">
              Explore the underlying mechanisms of parallel
              image processing. Adjust parameters, control
              execution, and observe how different computing
              architectures handle workloads.
            </p>

            <p className="mt-2 text-xs leading-relaxed text-muted">
              These demonstrations are educational simulations.
              Actual CPU and GPU performance measurements are
              available in the Processing Lab and Benchmarks pages.
            </p>

          </div>

        </div>


        {/* Navigation Tabs */}

        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {tabs.map((tab) => {

            const Icon = tab.icon;
            const selected = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  relative overflow-hidden rounded-2xl
                  border p-5 text-left
                  transition-all duration-300
                  ${
                    selected
                      ? "border-primary bg-primary/10 glow-green"
                      : "border-border bg-surface hover:border-primary/40"
                  }
                `}
              >

                <div
                  className={`
                    mb-4 flex h-12 w-12 items-center
                    justify-center rounded-xl
                    ${
                      selected
                        ? "bg-primary/20 text-primary"
                        : "bg-background text-muted"
                    }
                  `}
                >
                  <Icon size={25} />
                </div>

                <h3
                  className={`font-semibold ${
                    selected
                      ? "text-primary-light"
                      : "text-white"
                  }`}
                >
                  {tab.title}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {tab.description}
                </p>

                {selected && (
                  <motion.div
                    layoutId="visualization-tab"
                    className="absolute inset-x-0 bottom-0 h-1 bg-primary"
                  />
                )}

              </button>
            );
          })}

        </div>


        {/* Active Visualization */}

        <AnimatePresence mode="wait">

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >


            {/* CPU vs GPU */}

            {activeTab === "comparison" && (

              <div className="space-y-6">

                <div className="grid items-start gap-6 lg:grid-cols-2">

                  <CPUVisualization />

                  <GPUVisualization />

                </div>


                {/* Comparison Summary */}

                <div className="card">

                  <h2 className="mb-6 text-xl font-semibold">
                    CPU vs GPU Architecture
                  </h2>

                  <div className="overflow-x-auto rounded-xl border border-border">

                    <table className="w-full whitespace-nowrap text-left text-sm">

                      <thead className="border-b border-border bg-background">

                        <tr>

                          <th className="px-5 py-4 text-muted">
                            Characteristic
                          </th>

                          <th className="px-5 py-4 text-cpu">
                            CPU
                          </th>

                          <th className="px-5 py-4 text-primary-light">
                            GPU
                          </th>

                        </tr>

                      </thead>

                      <tbody className="divide-y divide-border">

                        {[
                          [
                            "Architecture",
                            "Few powerful cores",
                            "Many parallel execution units",
                          ],
                          [
                            "Execution in Our Project",
                            "Single-threaded baseline",
                            "Massively parallel",
                          ],
                          [
                            "Memory",
                            "System RAM",
                            "GPU VRAM",
                          ],
                          [
                            "Optimization",
                            "Low latency",
                            "High throughput",
                          ],
                          [
                            "Suitable Workloads",
                            "Sequential and smaller tasks",
                            "Highly parallel workloads",
                          ],
                          [
                            "Transfer Overhead",
                            "No GPU transfer required",
                            "RAM ↔ VRAM transfers",
                          ],
                          [
                            "Implementation",
                            "PyTorch CPU",
                            "PyTorch CUDA",
                          ],
                        ].map(([feature, cpu, gpu]) => (

                          <tr
                            key={feature}
                            className="hover:bg-white/5"
                          >

                            <td className="px-5 py-4 font-medium">
                              {feature}
                            </td>

                            <td className="px-5 py-4 text-muted">
                              {cpu}
                            </td>

                            <td className="px-5 py-4 text-muted">
                              {gpu}
                            </td>

                          </tr>

                        ))}

                      </tbody>

                    </table>

                  </div>

                  <p className="mt-5 text-xs leading-relaxed text-muted">
                    CPUs also support multithreading and vectorized
                    operations. Our project uses a single-threaded
                    CPU baseline for comparison with GPU execution.
                  </p>

                </div>

              </div>

            )}


            {/* CUDA Threads and Blocks */}

            {activeTab === "threads" && (
              <ThreadGrid />
            )}


            {/* CNN Convolution */}

            {activeTab === "convolution" && (
              <ConvolutionDemo />
            )}


            {/* Memory Transfer */}

            {activeTab === "memory" && (
              <MemoryTransfer />
            )}


          </motion.div>

        </AnimatePresence>


        {/* Continue Exploring */}

        <div className="relative mt-12 overflow-hidden rounded-3xl border border-primary/20 bg-surface p-8 md:p-12">

          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary/10 blur-[100px]" />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">

            <div className="max-w-2xl">

              <div className="mb-4 flex items-center gap-2 text-sm font-medium text-primary-light">

                <Microchip size={20} />

                From Theory to Practice

              </div>

              <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
                Experience Real GPU Computing
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-muted">
                Now that you understand the underlying concepts,
                execute actual image processing operations and
                compare measured CPU and GPU performance on
                the host hardware.
              </p>

            </div>


            <div className="flex shrink-0 flex-wrap gap-3">

              <Link
                to="/processing"
                className="btn-primary"
              >
                Launch Lab

                <ArrowRight size={18} />
              </Link>

              <Link
                to="/benchmarks"
                className="btn-secondary"
              >
                <BarChart3 size={18} />

                Benchmarks
              </Link>

            </div>

          </div>

        </div>

      </section>

    </>
  );
}

export default Visualization;