/** Design tokens — keep in sync with index.css @theme variables */
export const tokens = {
  radius: {
    sm: "0.375rem",
    md: "0.5rem",
    lg: "0.75rem",
    xl: "1rem",
  },
  spacing: {
    pageX: "1rem",
    pageY: "1rem",
    section: "1rem",
    stack: "0.75rem",
  },
  typography: {
    pageTitle: "text-lg font-semibold tracking-tight",
    sectionTitle: "text-sm font-medium",
    caption: "text-xs text-[var(--color-muted)]",
    statValue: "text-2xl font-semibold tabular-nums tracking-tight",
  },
  motion: {
    fast: "150ms",
    normal: "200ms",
  },
};

export const LOW_STOCK_THRESHOLD = 10;
