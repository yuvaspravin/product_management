import { cn } from "../../utils/cn";
import Card from "./Card";

const StatCard = ({
  label,
  value,
  hint,
  icon: Icon,
  tone = "default",
  className = "",
}) => {
  const toneClasses = {
    default: "text-[var(--color-foreground)]",
    success: "text-emerald-600 dark:text-emerald-400",
    warning: "text-amber-600 dark:text-amber-400",
    danger: "text-rose-600 dark:text-rose-400",
  };

  return (
    <Card className={cn("p-4", className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--color-muted)]">
            {label}
          </p>
          <p
            className={cn(
              "mt-1.5 truncate text-2xl font-semibold tabular-nums tracking-tight",
              toneClasses[tone] ?? toneClasses.default,
            )}
          >
            {value}
          </p>
          {hint && (
            <p className="mt-1 text-xs text-[var(--color-muted)]">{hint}</p>
          )}
        </div>
        {Icon && (
          <div
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
              "bg-[var(--color-surface-muted)] text-[var(--color-muted)]",
            )}
          >
            <Icon size={16} />
          </div>
        )}
      </div>
    </Card>
  );
};

export default StatCard;
