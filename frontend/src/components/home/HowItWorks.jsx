import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  Upload,
  SlidersHorizontal,
  Cpu,
  BarChart3,
  ArrowRight,
  Workflow,
  Zap,
} from "lucide-react";


const steps = [
  {
    number: "01",
    icon: Upload,
    title: "Upload Your Image",
    description:
      "Upload a JPG, JPEG, or PNG image. ParallelPix automatically extracts its resolution, channels, file size, and pixel count.",
  },
  {
    number: "02",
    icon: SlidersHorizontal,
    title: "Choose an Operation",
    description:
      "Select grayscale conversion, image resizing, or CNN-style convolution-based edge detection.",
  },
  {
    number: "03",
    icon: Cpu,
    title: "Select Computing Device",
    description:
      "Execute the operation on CPU, GPU, or both using PyTorch and NVIDIA CUDA.",
  },
  {
    number: "04",
    icon: BarChart3,
    title: "Analyze the Results",
    description:
      "Compare processed images, execution times, speedup, throughput, and download your results.",
  },
];


function HowItWorks() {
  return (
    <section className="section-padding relative overflow-hidden border-t border-border bg-surface">

      <div className="pointer-events-none absolute inset-0 grid-background opacity-30" />

      <div className="container-custom relative">

        {/* Section Header */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >

          <span className="badge mb-5">
            <Workflow size={14} />
            Processing Workflow
          </span>

          <h2 className="section-title">
            How ParallelPix Works
          </h2>

          <p className="section-description mt-5">
            From image upload to performance analysis,
            explore parallel computing in four simple steps.
          </p>

        </motion.div>


        {/* Workflow Steps */}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {steps.map((step, index) => {

            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
                className="relative"
              >

                <div className="card group h-full hover:border-primary/40">

                  {/* Step Number */}

                  <div className="mb-6 flex items-center justify-between">

                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10">

                      <Icon
                        size={27}
                        className="text-primary"
                      />

                    </div>

                    <span className="text-4xl font-bold text-white/10 transition-colors group-hover:text-primary/30">
                      {step.number}
                    </span>

                  </div>


                  {/* Step Content */}

                  <h3 className="mb-3 text-lg font-semibold">
                    {step.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>

                </div>


                {/* Connecting Arrow */}

                {index < steps.length - 1 && (
                  <div className="absolute -right-5 top-1/2 z-10 hidden -translate-y-1/2 rounded-full border border-border bg-background p-2 lg:block">

                    <ArrowRight
                      size={15}
                      className="text-primary"
                    />

                  </div>
                )}

              </motion.div>
            );
          })}

        </div>


        {/* Call to Action */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mt-20 overflow-hidden rounded-3xl border border-primary/20 bg-background px-6 py-14 text-center md:px-12 md:py-16"
        >

          <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/15 blur-[100px]" />

          <div className="relative">

            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 glow-green">

              <Zap size={32} className="text-primary" />

            </div>

            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Ready to Experience

              <span className="gradient-text mt-2 block">
                Parallel Computing?
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-muted leading-relaxed">
              Explore real CPU and GPU performance,
              experiment with image processing operations,
              and discover the advantages of parallel execution.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">

              <Link
                to="/processing"
                className="btn-primary"
              >
                <Zap size={19} />

                Start Processing

                <ArrowRight size={18} />
              </Link>

              <Link
                to="/visualization"
                className="btn-secondary"
              >
                Explore Visualizations
              </Link>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default HowItWorks;