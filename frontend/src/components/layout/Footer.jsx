import { Link } from "react-router-dom";

import {
  Cpu,
  ArrowUpRight,
  GraduationCap,
  Zap,
  Layers,
} from "lucide-react";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "Processing Lab", path: "/processing" },
  { name: "Batch Processing", path: "/batch" },
  { name: "Benchmarks", path: "/benchmarks" },
];

const resourceLinks = [
  { name: "Parallel Visualization", path: "/visualization" },
  { name: "System Information", path: "/system" },
  { name: "System Architecture", path: "/architecture" },
  { name: "About Project", path: "/about" },
];

const technologies = [
  "React",
  "FastAPI",
  "PyTorch",
  "CUDA",
  "Tailwind CSS",
];

function Footer() {
  return (
    <footer className="border-t border-border bg-surface">

      <div className="container-custom">

        {/* Main Footer */}

        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-4">

          {/* Branding */}

          <div>

            <Link
              to="/"
              className="inline-flex items-center gap-3"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/30 bg-primary/10">
                <Cpu size={25} className="text-primary" />
              </div>

              <div>
                <h2 className="text-xl font-bold">
                  Parallel<span className="text-primary">Pix</span>
                </h2>

                <p className="text-[10px] uppercase tracking-widest text-muted">
                  GPU Computing
                </p>
              </div>
            </Link>

            <p className="mt-5 text-sm leading-relaxed text-muted">
              An interactive platform for GPU-accelerated
              image processing, performance benchmarking,
              and parallel computing visualization.
            </p>

            <div className="mt-5 flex items-center gap-2 text-sm text-primary-light">
              <Zap size={16} />
              Powered by PyTorch and CUDA
            </div>

          </div>


          {/* Quick Links */}

          <div>

            <h3 className="mb-5 font-semibold text-white">
              Quick Links
            </h3>

            <div className="space-y-3">

              {quickLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="group flex items-center gap-2 text-sm text-muted transition-colors hover:text-primary-light"
                >
                  {link.name}

                  <ArrowUpRight
                    size={13}
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </Link>
              ))}

            </div>

          </div>


          {/* Resources */}

          <div>

            <h3 className="mb-5 font-semibold text-white">
              Explore
            </h3>

            <div className="space-y-3">

              {resourceLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="group flex items-center gap-2 text-sm text-muted transition-colors hover:text-primary-light"
                >
                  {link.name}

                  <ArrowUpRight
                    size={13}
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </Link>
              ))}

            </div>

          </div>


          {/* Academic Information */}

          <div>

            <h3 className="mb-5 font-semibold text-white">
              Academic Project
            </h3>

            <div className="flex items-start gap-3">

              <GraduationCap
                size={24}
                className="shrink-0 text-primary"
              />

              <div>
                <p className="text-sm font-medium">
                  University of Gujrat
                </p>

                <p className="mt-1 text-xs text-muted">
                  Department of Computer Science
                </p>

                <p className="mt-1 text-xs text-muted">
                  BS Computer Science
                </p>
              </div>

            </div>

            <div className="mt-5 flex items-start gap-3">

              <Layers
                size={20}
                className="shrink-0 text-primary"
              />

              <div>
                <p className="text-sm font-medium">
                  Parallel and Distributed Computing
                </p>

                <p className="mt-1 text-xs text-muted">
                  Semester Project
                </p>
              </div>

            </div>

          </div>

        </div>


        {/* Technology Stack */}

        <div className="flex flex-wrap items-center justify-center gap-3 border-t border-border py-6">

          <span className="mr-2 text-xs font-medium uppercase tracking-wider text-muted">
            Built with
          </span>

          {technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-border bg-background px-3 py-1.5 text-xs text-muted transition-colors hover:border-primary/40 hover:text-primary-light"
            >
              {technology}
            </span>
          ))}

        </div>


        {/* Bottom Footer */}

        <div className="flex flex-col items-center justify-between gap-4 border-t border-border py-6 text-center sm:flex-row sm:text-left">

          <p className="text-xs text-muted">
            © {new Date().getFullYear()} ParallelPix.
            Developed for academic purposes.
          </p>

          <div className="flex items-center gap-4">

            <span className="flex items-center gap-2 text-xs text-muted">

              <span className="h-2 w-2 rounded-full bg-primary" />

              GPU-Accelerated Platform

            </span>

            <span className="rounded-md border border-border px-2 py-1 text-xs text-muted">
              v1.0.0
            </span>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;