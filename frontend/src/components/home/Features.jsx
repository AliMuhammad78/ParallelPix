import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  Image,
  Cpu,
  Zap,
  BarChart3,
  Layers,
  Grid3X3,
  Monitor,
  Download,
  ArrowUpRight,
} from "lucide-react";

const features = [
  {
    icon: Image,
    title: "Image Processing",
    description:
      "Perform grayscale conversion, bilinear resizing, and convolution-based edge detection.",
    path: "/processing",
  },
  {
    icon: Cpu,
    title: "CPU Computing",
    description:
      "Execute image processing operations using a single-threaded CPU baseline.",
    path: "/processing",
  },
  {
    icon: Zap,
    title: "GPU Acceleration",
    description:
      "Harness NVIDIA CUDA and PyTorch to accelerate image processing through parallel computation.",
    path: "/processing",
  },
  {
    icon: BarChart3,
    title: "Performance Benchmarking",
    description:
      "Compare execution time, speedup, throughput, and memory transfer overhead across different resolutions.",
    path: "/benchmarks",
  },
  {
    icon: Layers,
    title: "Batch Processing",
    description:
      "Upload and process multiple images in a single request using CPU or GPU computing.",
    path: "/batch",
  },
  {
    icon: Grid3X3,
    title: "Interactive Visualization",
    description:
      "Explore GPU threads, blocks, grids, data parallelism, and CNN convolution through visual demonstrations.",
    path: "/visualization",
  },
  {
    icon: Monitor,
    title: "Hardware Monitoring",
    description:
      "Explore live CPU, GPU, RAM, VRAM, CUDA, and PyTorch information from the host system.",
    path: "/system",
  },
  {
    icon: Download,
    title: "Downloadable Results",
    description:
      "Download processed images and export actual performance benchmark results in CSV or JSON format.",
    path: "/benchmarks",
  },
];

function Features() {
  return (
    <section className="section-padding bg-background">

      <div className="container-custom">

        {/* Section Header */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >

          <span className="badge mb-5">
            <Layers size={14} />
            Platform Capabilities
          </span>

          <h2 className="section-title">
            Everything You Need to Explore

            <span className="gradient-text mt-2 block">
              Parallel Computing
            </span>
          </h2>

          <p className="section-description mt-5">
            A comprehensive environment for image processing,
            performance analysis, and interactive exploration
            of CPU and GPU computing.
          </p>

        </motion.div>


        {/* Feature Cards */}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {features.map((feature, index) => {

            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                }}
                className="h-full"
              >

                <Link
                  to={feature.path}
                  className="card group flex h-full flex-col hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
                >

                  {/* Feature Icon */}

                  <div className="mb-5 flex items-center justify-between">

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 transition-colors group-hover:bg-primary/20">

                      <Icon
                        size={24}
                        className="text-primary"
                      />

                    </div>

                    <ArrowUpRight
                      size={19}
                      className="text-muted transition-colors group-hover:text-primary"
                    />

                  </div>


                  {/* Feature Content */}

                  <h3 className="mb-3 text-lg font-semibold text-white transition-colors group-hover:text-primary-light">

                    {feature.title}

                  </h3>

                  <p className="flex-1 text-sm leading-relaxed text-muted">

                    {feature.description}

                  </p>


                  {/* Feature Link */}

                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary-light">

                    Explore feature

                    <ArrowUpRight size={14} />

                  </span>

                </Link>

              </motion.div>
            );
          })}

        </div>

      </div>

    </section>
  );
}

export default Features;