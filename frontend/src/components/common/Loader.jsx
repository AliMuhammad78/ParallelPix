import { Loader2 } from "lucide-react";

function Loader({
  message = "Loading...",
  description = "",
  size = "md",
  fullScreen = false,
}) {
  const sizes = {
    sm: 24,
    md: 40,
    lg: 56,
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className={`
        flex flex-col items-center justify-center
        gap-4 text-center
        ${fullScreen ? "min-h-screen" : "min-h-[200px] py-10"}
      `}
    >

      <div className="relative flex items-center justify-center">

        <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl" />

        <Loader2
          size={sizes[size] || sizes.md}
          className="relative animate-spin text-primary"
        />

      </div>

      <div>

        <p className="font-semibold text-white">
          {message}
        </p>

        {description && (
          <p className="mt-2 max-w-md text-sm text-muted">
            {description}
          </p>
        )}

      </div>

    </div>
  );
}

export default Loader;