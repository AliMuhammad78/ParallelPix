import { motion } from "framer-motion";

const variants = {
  cpu: {
    text: "text-cpu",
    background: "bg-cpu/10",
    border: "border-cpu/20",
  },

  gpu: {
    text: "text-primary-light",
    background: "bg-primary/10",
    border: "border-primary/20",
  },

  neutral: {
    text: "text-white",
    background: "bg-white/5",
    border: "border-border",
  },

  success: {
    text: "text-emerald-400",
    background: "bg-emerald-500/10",
    border: "border-emerald-500/20",
  },

  warning: {
    text: "text-amber-400",
    background: "bg-amber-500/10",
    border: "border-amber-500/20",
  },

  danger: {
    text: "text-red-400",
    background: "bg-red-500/10",
    border: "border-red-500/20",
  },

  info: {
    text: "text-blue-400",
    background: "bg-blue-500/10",
    border: "border-blue-500/20",
  },
};


function MetricsCard({
  title,
  value,
  unit = "",
  description = "",
  icon: Icon,
  variant = "neutral",
  decimals = 2,
  className = "",
}) {

  const style = variants[variant] || variants.neutral;

  const formattedValue =
    typeof value === "number"
      ? Number.isFinite(value)
        ? value.toLocaleString("en-US", {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          })
        : "—"
      : value ?? "—";


  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={`
        relative h-full overflow-hidden rounded-2xl
        border bg-surface p-5 transition-all duration-300
        hover:-translate-y-1 hover:shadow-lg
        ${style.border}
        ${className}
      `}
    >

      {/* Background Glow */}

      <div
        className={`
          pointer-events-none absolute -right-8 -top-8
          h-24 w-24 rounded-full blur-3xl
          ${style.background}
        `}
      />


      {/* Metric Header */}

      <div className="relative mb-5 flex items-center justify-between gap-3">

        <h3 className="text-sm font-medium text-muted">
          {title}
        </h3>

        {Icon && (
          <div
            className={`
              flex h-11 w-11 shrink-0 items-center
              justify-center rounded-xl
              ${style.background}
            `}
          >

            <Icon size={23} className={style.text} />

          </div>
        )}

      </div>


      {/* Metric Value */}

      <div className="relative flex flex-wrap items-baseline gap-2">

        <span
          className={`
            break-all text-3xl font-bold
            tracking-tight tabular-nums
            ${style.text}
          `}
        >
          {formattedValue}
        </span>

        {unit && formattedValue !== "—" && (
          <span className="text-sm font-medium text-muted">
            {unit}
          </span>
        )}

      </div>


      {/* Description */}

      {description && (
        <p className="relative mt-3 text-xs leading-relaxed text-muted">
          {description}
        </p>
      )}

    </motion.div>
  );
}

export default MetricsCard;