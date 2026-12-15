import { Loader2 } from "lucide-react";

const variants = {
  primary: "btn-primary",

  secondary: "btn-secondary",

  outline:
    "border border-primary text-primary hover:bg-primary/10",

  ghost:
    "text-muted hover:bg-white/5 hover:text-white",

  danger:
    "border border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20",
};

const sizes = {
  sm: "px-3 py-2 text-sm",
  md: "px-5 py-3 text-sm",
  lg: "px-7 py-4 text-base",
};

function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  icon: Icon,
  className = "",
  type = "button",
  fullWidth = false,
  ...props
}) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading}
      className={`
        inline-flex items-center justify-center
        gap-2 rounded-xl font-semibold
        transition-all duration-300
        disabled:cursor-not-allowed
        disabled:opacity-50
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
    >

      {loading ? (
        <Loader2 size={18} className="animate-spin" />
      ) : (
        Icon && <Icon size={18} />
      )}

      {children}

    </button>
  );
}

export default Button;