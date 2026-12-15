import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight, Home } from "lucide-react";

function PageHeader({
  title,
  description,
  icon: Icon,
  badge,
  actions,
}) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-surface">

      {/* Background */}

      <div className="pointer-events-none absolute inset-0 grid-background opacity-50" />

      <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />

      <div className="container-custom relative py-10 md:py-14">

        {/* Breadcrumb */}

        <div className="mb-8 flex items-center gap-2 text-sm text-muted">

          <Link
            to="/"
            className="flex items-center gap-2 transition-colors hover:text-primary"
          >
            <Home size={15} />
            Home
          </Link>

          <ChevronRight size={14} />

          <span className="text-white">
            {title}
          </span>

        </div>

        {/* Header Content */}

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >

          <div className="max-w-3xl">

            {Icon && (
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10">

                <Icon size={28} className="text-primary" />

              </div>
            )}

            {badge && (
              <span className="badge mb-4">
                {badge}
              </span>
            )}

            <h1 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
              {title}
            </h1>

            {description && (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
                {description}
              </p>
            )}

          </div>

          {actions && (
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              {actions}
            </div>
          )}

        </motion.div>

      </div>

    </section>
  );
}

export default PageHeader;