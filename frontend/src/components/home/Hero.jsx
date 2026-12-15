import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  ArrowRight,
  Cpu,
  Zap,
  Layers,
  BarChart3,
  GitCompareArrows,
  Microchip,
} from "lucide-react";


const technologies = [
  "PyTorch",
  "NVIDIA CUDA",
  "CNN Convolution",
  "Parallel Computing",
];


function Hero() {
  return (
    <section className="hero-background relative overflow-hidden">

      {/* Background Effects */}

      <div className="pointer-events-none absolute inset-0 grid-background opacity-60" />

      <div className="pointer-events-none absolute right-0 top-20 h-96 w-96 rounded-full bg-primary/10 blur-[150px]" />


      <div className="container-custom relative grid items-center gap-16 py-20 lg:min-h-[680px] lg:grid-cols-2 lg:py-24">

        {/* Left Content */}

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >

          <div className="badge mb-7">
            <Zap size={14} />
            GPU-Accelerated Computing Platform
          </div>

          <h1 className="text-5xl font-bold leading-[1.1] tracking-tight md:text-6xl xl:text-7xl">

            Image Processing.

            <span className="gradient-text mt-2 block">
              Powered by Parallelism.
            </span>

          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">

            Experience the power of GPU computing.
            Process images using PyTorch and CUDA,
            compare CPU and GPU performance, and explore
            parallel computing through interactive visualizations.

          </p>


          {/* Action Buttons */}

          <div className="mt-9 flex flex-wrap gap-4">

            <Link
              to="/processing"
              className="btn-primary"
            >
              <Zap size={20} />

              Launch Processing Lab

              <ArrowRight size={18} />
            </Link>

            <Link
              to="/benchmarks"
              className="btn-secondary"
            >
              <BarChart3 size={20} />

              View Benchmarks
            </Link>

          </div>


          {/* Technology Tags */}

          <div className="mt-10 flex flex-wrap gap-3">

            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-border bg-surface/70 px-3 py-1.5 text-xs text-muted"
              >
                {technology}
              </span>
            ))}

          </div>

        </motion.div>


        {/* Right Visualization */}

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative"
        >

          <div className="absolute -inset-5 rounded-3xl bg-primary/5 blur-3xl" />

          <div className="card glow-green relative p-5 md:p-7">


            {/* Panel Header */}

            <div className="mb-7 flex items-center justify-between border-b border-border pb-5">

              <div className="flex items-center gap-3">

                <div className="rounded-xl bg-primary/10 p-3">
                  <GitCompareArrows
                    size={22}
                    className="text-primary"
                  />
                </div>

                <div>

                  <h2 className="font-semibold">
                    Computing Architecture
                  </h2>

                  <p className="mt-1 text-xs text-muted">
                    Sequential vs Parallel Execution
                  </p>

                </div>

              </div>

              <span className="hidden items-center gap-2 text-xs text-primary-light sm:flex">

                <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />

                Interactive Demo

              </span>

            </div>


            {/* CPU Visualization */}

            <div className="rounded-xl border border-cpu/20 bg-cpu/5 p-4 md:p-5">

              <div className="mb-4 flex items-center justify-between">

                <div className="flex items-center gap-2">

                  <Cpu size={22} className="text-cpu" />

                  <span className="font-semibold">
                    CPU Processing
                  </span>

                </div>

                <span className="text-xs text-cpu">
                  Single-thread baseline
                </span>

              </div>

              <div className="grid grid-cols-12 gap-1.5">

                {Array.from({ length: 48 }).map((_, index) => (
                  <motion.div
                    key={index}
                    className="aspect-square rounded-sm bg-cpu"
                    animate={{
                      opacity: [0.12, 1, 0.12],
                    }}
                    transition={{
                      duration: 1.2,
                      delay: index * 0.09,
                      repeat: Infinity,
                      repeatDelay: 3.2,
                    }}
                  />
                ))}

              </div>

              <p className="mt-4 text-xs leading-relaxed text-muted">

                Work progresses sequentially in the
                single-threaded CPU baseline.

              </p>

            </div>


            {/* GPU Visualization */}

            <div className="mt-5 rounded-xl border border-primary/20 bg-primary/5 p-4 md:p-5">

              <div className="mb-4 flex items-center justify-between">

                <div className="flex items-center gap-2">

                  <Microchip
                    size={22}
                    className="text-primary"
                  />

                  <span className="font-semibold">
                    GPU Processing
                  </span>

                </div>

                <span className="text-xs text-primary-light">
                  Parallel execution
                </span>

              </div>

              <div className="grid grid-cols-12 gap-1.5">

                {Array.from({ length: 48 }).map((_, index) => (
                  <motion.div
                    key={index}
                    className="aspect-square rounded-sm bg-primary"
                    animate={{
                      opacity: [0.15, 1, 0.15],
                    }}
                    transition={{
                      duration: 1.2,
                      delay: Math.floor(index / 12) * 0.15,
                      repeat: Infinity,
                      repeatDelay: 1,
                    }}
                  />
                ))}

              </div>

              <p className="mt-4 text-xs leading-relaxed text-muted">

                Multiple GPU threads process independent
                image elements concurrently.

              </p>

            </div>


            {/* Panel Footer */}

            <div className="mt-6 flex items-center gap-3 border-t border-border pt-5">

              <Layers
                size={20}
                className="shrink-0 text-primary"
              />

              <p className="text-xs leading-relaxed text-muted">

                Conceptual visualization of data parallelism.
                Actual performance is measured in the Processing Lab.

              </p>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default Hero;