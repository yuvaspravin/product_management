import { forwardRef } from "react";

import { cn } from "../../utils/cn";

const variants = {
  primary:
    "bg-[var(--color-accent)] text-[var(--color-accent-foreground)] hover:opacity-90",
  secondary:
    "border border-[var(--color-border)] bg-[var(--color-surface-muted)] text-[var(--color-foreground)] hover:bg-[var(--color-border)]/40",
  ghost:
    "bg-transparent text-[var(--color-muted-foreground)] hover:bg-[var(--color-surface-muted)]",
  danger: "bg-rose-600 text-white hover:bg-rose-700",
  success: "bg-emerald-600 text-white hover:bg-emerald-700",
};

const sizes = {
  sm: "h-8 px-3 text-xs gap-1.5",
  md: "h-9 px-3.5 text-sm gap-2",
  lg: "h-10 px-4 text-sm gap-2",
  icon: "h-9 w-9 p-0 justify-center",
};

const Button = forwardRef(
  (
    {
      children,
      className = "",
      variant = "primary",
      size = "md",
      type = "button",
      ...props
    },
    ref,
  ) => (
    <button
      ref={ref}
      type={type}
      className={cn(
        "inline-flex items-center justify-center rounded-lg font-medium transition-colors duration-150",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-background)]",
        "disabled:pointer-events-none disabled:opacity-50",
        variants[variant] ?? variants.primary,
        sizes[size] ?? sizes.md,
        className,
      )}
      {...props}
    >
      {children}
    </button>
  ),
);

Button.displayName = "Button";

export default Button;
