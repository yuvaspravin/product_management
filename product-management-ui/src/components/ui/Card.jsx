import { cn } from "../../utils/cn";

const Card = ({ children, className = "", ...props }) => (
  <div
    className={cn(
      "rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[var(--shadow-sm)]",
      className,
    )}
    {...props}
  >
    {children}
  </div>
);

export default Card;
