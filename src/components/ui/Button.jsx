import { motion } from "framer-motion";

/** Variant styles live here (never inline colors in feature components). */
const variants = {
  primary:
    "bg-gradient-brand text-primary-foreground shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-glow)]",
  glass: "glass text-foreground hover-glow",
  outline:
    "border border-border bg-transparent text-foreground hover:border-primary hover:text-primary",
  ghost: "text-muted-foreground hover:text-foreground",
};

const sizes = {
  sm: "px-3.5 py-2 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-sm sm:text-base",
};

/**
 * Animated button that renders as <a> when `href` is provided, else <button>.
 */
export default function Button({
  as,
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}) {
  const Tag = motion[as ?? (href ? "a" : "button")];

  return (
    <Tag
      href={href}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}