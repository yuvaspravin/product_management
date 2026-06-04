import { cn } from "../../utils/cn";

const variants = {
  default:
    "bg-[var(--color-surface-muted)] text-[var(--color-muted-foreground)]",
  success: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  warning: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
  danger: "bg-rose-500/10 text-rose-700 dark:text-rose-400",
};

const Badge = ({ children, variant = "default", className = "" }) => (
  <span
    className={cn(
      "inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-medium",
      variants[variant] ?? variants.default,
      className,
    )}
  >
    {children}
  </span>
);

export default Badge;
