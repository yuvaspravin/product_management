import { cn } from "../../utils/cn";

const Spinner = ({ className = "", size = "md" }) => {
  const sizeClass =
    size === "sm" ? "h-4 w-4" : size === "lg" ? "h-8 w-8" : "h-5 w-5";

  return (
    <span
      role="status"
      aria-label="Loading"
      className={cn(
        "inline-block animate-spin rounded-full border-2 border-slate-200 border-t-slate-600",
        "dark:border-slate-700 dark:border-t-slate-300",
        sizeClass,
        className,
      )}
    />
  );
};

export default Spinner;
