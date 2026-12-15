import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  Users,
  GraduationCap,
  Target,
  Cpu,
  Microchip,
  Layers,
  BarChart3,
  Code2,
  Zap,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  University,
  User,
} from "lucide-react";

import PageHeader from "../components/common/PageHeader";


const teamMembers = [
  {
    name: "Muhammad Ali",
    rollNumber: "23021519-095",
    initials: "MA",
  },
  {
    name: "Uzair Ali",
    rollNumber: "23021519-001",
    initials: "UA",
  },
  {
    name: "Shayan Ashfaq",
    rollNumber: "23021519-104",
    initials: "SA",
  },
  {
    name: "Zain Ali",
    rollNumber: "23021519-122",
    initials: "ZA",
  },
];


const objectives = [
  {
    icon: Cpu,
    title: "CPU-Based Computing",
    description:
      "Implement image processing operations using a single-threaded CPU baseline.",
  },
  {
    icon: Microchip,
    title: "GPU Parallel Computing",
    description:
      "Utilize NVIDIA CUDA and PyTorch for parallel image processing.",
  },
  {
    icon: BarChart3,
    title: "Performance Comparison",
    description:
      "Compare CPU and GPU execution time, speedup, throughput, and transfer overhead.",
  },
  {
    icon: Layers,
    title: "CNN-Based Convolution",
    description:
      "Apply convolutional filters for edge detection and demonstrate feature extraction.",
  },
  {
    icon: Code2,
    title: "Interactive Web Application",
    description:
      "Develop a professional platform for image processing and performance visualization.",
  },
  {
    icon: BookOpen,
    title: "Conceptual Understanding",
    description:
      "Demonstrate threads, blocks, grids, memory transfers, and data parallelism.",
  },
];


const technologies = [
  "React.js",
  "Vite",
  "Tailwind CSS",
  "FastAPI",
  "Python",
  "PyTorch",
  "NVIDIA CUDA",
  "cuDNN",
  "NumPy",
  "Pillow",
  "Recharts",
  "Framer Motion",
];


function About() {
  return (
    <>

      {/* Page Header */}

      <PageHeader
        title="About ParallelPix"
        description="An academic project exploring GPU-accelerated image processing, parallel computing, and practical performance evaluation."
        icon={Users}
        badge="Academic Project"
      />


      <section className="container-custom space-y-16 py-10 md:py-14">


        {/* Project Introduction */}

        <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-surface p-7 md:p-12">

          <div className="pointer-events-none absolute inset-0 grid-background opacity-40" />

          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-primary/10 blur-[120px]" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.5fr_1fr]">

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >

              <span className="badge mb-5">
                <Zap size={15} />
                Project Introduction
              </span>

              <h2 className="text-3xl font-bold leading-tight md:text-4xl">

                Parallel Image Processing

                <span className="gradient-text mt-2 block">
                  using GPU Computing
                </span>

              </h2>

              <p className="mt-6 text-base leading-relaxed text-muted">

                ParallelPix is an interactive web application
                developed as a semester project for the Parallel
                and Distributed Computing course.

              </p>

              <p className="mt-4 text-base leading-relaxed text-muted">

                The platform performs grayscale conversion,
                image resizing, and convolution-based edge
                detection using CPU and GPU computing.
                It measures actual execution performance and
                demonstrates the advantages and limitations
                of parallel processing.

              </p>

              <p className="mt-4 text-base leading-relaxed text-muted">

                By combining parallel computing with concepts
                from machine learning and deep learning,
                ParallelPix provides a practical and interactive
                environment for understanding GPU acceleration.

              </p>

            </motion.div>


            {/* Project Branding */}

            <div className="rounded-3xl border border-primary/20 bg-background p-8 text-center glow-green">

              <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-3xl border border-primary/30 bg-primary/10">

                <Cpu
                  size={64}
                  className="text-primary"
                />

              </div>

              <h3 className="mt-6 text-3xl font-bold">

                Parallel<span className="text-primary">Pix</span>

              </h3>

              <p className="mt-3 text-sm text-muted">
                GPU Accelerated Image Processing
              </p>

              <div className="mt-6 flex flex-wrap justify-center gap-2">

                {["PyTorch", "CUDA", "CNN", "React"].map(
                  (item) => (

                    <span key={item} className="badge">
                      {item}
                    </span>

                  )
                )}

              </div>

            </div>

          </div>

        </div>


        {/* Academic Information */}

        <div>

          <div className="mb-8">

            <span className="badge mb-4">
              <GraduationCap size={15} />
              Academic Information
            </span>

            <h2 className="section-title">
              Project Background
            </h2>

          </div>


          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {[
              {
                icon: University,
                label: "University",
                value: "University of Gujrat",
              },
              {
                icon: GraduationCap,
                label: "Degree Program",
                value: "BS Computer Science",
              },
              {
                icon: BookOpen,
                label: "Course",
                value: "Parallel and Distributed Computing",
              },
              {
                icon: Users,
                label: "Project Type",
                value: "Semester Group Project",
              },
            ].map((item) => {

              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="card card-hover"
                >

                  <div className="mb-5 rounded-xl bg-primary/10 p-3 w-fit">

                    <Icon
                      size={26}
                      className="text-primary"
                    />

                  </div>

                  <p className="text-xs uppercase tracking-wider text-muted">
                    {item.label}
                  </p>

                  <h3 className="mt-3 font-semibold leading-relaxed">
                    {item.value}
                  </h3>

                </div>
              );

            })}

          </div>

        </div>


        {/* Project Objectives */}

        <div>

          <div className="mb-10 text-center">

            <span className="badge mb-4">
              <Target size={15} />
              Our Objectives
            </span>

            <h2 className="section-title">
              What We Aim to Achieve
            </h2>

            <p className="section-description mx-auto mt-4 max-w-2xl">

              Connecting theoretical computing concepts
              with practical implementation and measurable results.

            </p>

          </div>


          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

            {objectives.map((objective, index) => {

              const Icon = objective.icon;

              return (
                <motion.div
                  key={objective.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.08,
                  }}
                  className="card card-hover"
                >

                  <div className="mb-5 flex items-center justify-between">

                    <div className="rounded-xl bg-primary/10 p-3">

                      <Icon
                        size={25}
                        className="text-primary"
                      />

                    </div>

                    <CheckCircle2
                      size={20}
                      className="text-primary/50"
                    />

                  </div>

                  <h3 className="text-lg font-semibold">
                    {objective.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {objective.description}
                  </p>

                </motion.div>
              );

            })}

          </div>

        </div>


        {/* Group Members */}

        <div>

          <div className="mb-10 text-center">

            <span className="badge mb-4">
              <Users size={15} />
              Project Team
            </span>

            <h2 className="section-title">
              Meet Our Team
            </h2>

            <p className="section-description mx-auto mt-4 max-w-2xl">

              Computer Science students collaborating to explore
              and implement practical parallel computing solutions.

            </p>

          </div>


          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {teamMembers.map((member, index) => (

              <motion.div
                key={member.rollNumber}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
                className="card card-hover relative overflow-hidden text-center"
              >

                <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-primary-dark via-primary to-primary-light" />

                <div className="mx-auto mb-6 mt-4 flex h-24 w-24 items-center justify-center rounded-full border-2 border-primary/30 bg-primary/10 glow-green">

                  <span className="text-3xl font-bold text-primary-light">
                    {member.initials}
                  </span>

                </div>

                <h3 className="text-xl font-bold">
                  {member.name}
                </h3>

                <p className="mt-3 font-mono text-sm text-primary-light">
                  {member.rollNumber}
                </p>

                <div className="my-5 border-t border-border" />

                <div className="flex items-center justify-center gap-2 text-xs text-muted">

                  <User size={15} />

                  Project Group Member

                </div>

                <div className="mt-3 flex items-center justify-center gap-2 text-xs text-muted">

                  <GraduationCap size={16} />

                  BS Computer Science

                </div>

              </motion.div>

            ))}

          </div>

        </div>


        {/* Project Scope */}

        <div className="card">

          <div className="mb-6 flex items-center gap-3">

            <div className="rounded-xl bg-primary/10 p-3">

              <Target size={25} className="text-primary" />

            </div>

            <h2 className="text-xl font-semibold">
              Project Scope
            </h2>

          </div>

          <div className="grid gap-4 md:grid-cols-2">

            {[
              "Grayscale conversion using tensor operations",
              "Image resizing using bilinear interpolation",
              "Edge detection using CNN-style convolution",
              "CPU and GPU performance comparison",
              "Multiple-resolution performance benchmarking",
              "Batch image processing",
              "Interactive parallel computing visualizations",
              "Hardware and memory information",
              "Downloadable images and benchmark reports",
              "Responsive full-stack web application",
            ].map((item) => (

              <div
                key={item}
                className="flex items-start gap-3 rounded-xl border border-border bg-background p-4"
              >

                <CheckCircle2
                  size={20}
                  className="shrink-0 text-primary"
                />

                <span className="text-sm leading-relaxed">
                  {item}
                </span>

              </div>

            ))}

          </div>

          <p className="mt-5 text-xs leading-relaxed text-muted">

            The project focuses on CPU and GPU parallel computing
            on a single host. It uses predefined convolutional
            filters without neural network training or distributed
            computation across multiple machines.

          </p>

        </div>


        {/* Technologies */}

        <div className="card text-center">

          <span className="badge mb-4">
            <Code2 size={15} />
            Technology Stack
          </span>

          <h2 className="text-2xl font-bold">
            Built with Modern Technologies
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted">

            Combining web development, high-performance computing,
            and deep learning frameworks in one platform.

          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">

            {technologies.map((technology) => (

              <span
                key={technology}
                className="rounded-xl border border-border bg-background px-5 py-3 text-sm font-medium text-muted transition-colors hover:border-primary hover:text-primary-light"
              >
                {technology}
              </span>

            ))}

          </div>

        </div>


        {/* Call to Action */}

        <div className="relative overflow-hidden rounded-3xl border border-primary/20 bg-primary/5 p-8 text-center md:p-12">

          <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/10 blur-[100px]" />

          <div className="relative">

            <Zap
              size={40}
              className="mx-auto mb-5 text-primary"
            />

            <h2 className="text-3xl font-bold">
              Explore Our Project
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted">

              Experience actual GPU computing, compare performance,
              and explore interactive demonstrations of parallel
              image processing.

            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-4">

              <Link
                to="/processing"
                className="btn-primary"
              >

                Launch Processing Lab

                <ArrowRight size={18} />

              </Link>

              <Link
                to="/architecture"
                className="btn-secondary"
              >

                View Architecture

              </Link>

            </div>

          </div>

        </div>

      </section>

    </>
  );
}

export default About;