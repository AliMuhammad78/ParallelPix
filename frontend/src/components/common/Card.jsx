import { motion } from "framer-motion";

function Card({
  children,
  title,
  description,
  icon: Icon,
  className = "",
  hover = false,
  animated = false,
  ...props
}) {
  const Component = animated ? motion.div : "div";

  const animationProps = animated
    ? {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.4 },
      }
    : {};

  return (
    <Component
      {...props}
      {...animationProps}
      className={`
        card
        ${hover ? "card-hover" : ""}
        ${className}
      `}
    >

      {/* Card Icon */}

      {Icon && (
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10">
          <Icon size={24} className="text-primary" />
        </div>
      )}

      {/* Card Title */}

      {title && (
        <h3 className="mb-2 text-lg font-semibold text-white">
          {title}
        </h3>
      )}

      {/* Card Description */}

      {description && (
        <p className="mb-4 text-sm leading-relaxed text-muted">
          {description}
        </p>
      )}

      {/* Card Content */}

      {children}

    </Component>
  );
}

export default Card;