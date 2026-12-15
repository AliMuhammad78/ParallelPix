import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  Home,
  ArrowLeft,
  Zap,
  AlertTriangle,
} from "lucide-react";


function NotFound() {
  return (
    <section className="hero-background relative flex min-h-[70vh] items-center justify-center overflow-hidden">

      {/* Background Effects */}

      <div className="pointer-events-none absolute inset-0 grid-background opacity-50" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[150px]" />


      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="container-custom relative py-20 text-center"
      >

        {/* Error Icon */}

        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 glow-green">

          <AlertTriangle
            size={40}
            className="text-primary"
          />

        </div>


        {/* Error Code */}

        <h1 className="gradient-text text-8xl font-bold tracking-tight md:text-[160px]">
          404
        </h1>

        <h2 className="mt-4 text-3xl font-bold md:text-4xl">
          Page Not Found
        </h2>

        <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-muted">
          The page you are looking for does not exist or may
          have been moved. Return to the homepage or continue
          exploring the ParallelPix Processing Lab.
        </p>


        {/* Navigation Buttons */}

        <div className="mt-9 flex flex-wrap justify-center gap-4">

          <Link
            to="/"
            className="btn-primary"
          >
            <Home size={19} />

            Back to Home
          </Link>

          <Link
            to="/processing"
            className="btn-secondary"
          >
            <Zap size={19} />

            Processing Lab
          </Link>

        </div>


        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-primary"
        >
          <ArrowLeft size={15} />

          Return to ParallelPix
        </Link>

      </motion.div>

    </section>
  );
}

export default NotFound;