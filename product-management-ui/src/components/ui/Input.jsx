import { cn } from "../../utils/cn";

const Input = ({ className = "", error, ...props }) => (
  <input
    className={cn(
      "h-9 w-full rounded-lg border px-3 text-sm transition-colors duration-150 outline-none",
      "border-[var(--color-border)] bg-[var(--color-surface-muted)] text-[var(--color-foreground)]",
      "placeholder:text-[var(--color-muted)]",
      "focus:border-[var(--color-ring)] focus:ring-2 focus:ring-[var(--color-border)]",
      "disabled:cursor-not-allowed disabled:opacity-50",
      error &&
        "border-rose-500 focus:border-rose-500 focus:ring-rose-500/20",
      className,
    )}
    {...props}
  />
);

export default Input;
