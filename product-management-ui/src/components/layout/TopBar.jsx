import { FiLogOut, FiPlus } from "react-icons/fi";

import Button from "../ui/Button";
import ThemeToggle from "../ui/ThemeToggle";

const TopBar = ({ title, subtitle, onAdd, onLogout }) => (
  <header className="electron-drag flex h-12 shrink-0 items-center justify-between gap-4 border-b border-[var(--color-border)] bg-[var(--color-surface)] px-4">
    <div className="electron-no-drag min-w-0">
      <h1 className="truncate text-sm font-semibold text-[var(--color-foreground)]">
        {title}
      </h1>
      {subtitle && (
        <p className="truncate text-[11px] text-[var(--color-muted)]">
          {subtitle}
        </p>
      )}
    </div>

    <div className="electron-no-drag flex items-center gap-1.5">
      <ThemeToggle />
      {onAdd && (
        <Button variant="primary" size="sm" onClick={onAdd}>
          <FiPlus size={14} />
          <span className="hidden sm:inline">Add product</span>
        </Button>
      )}
      {onLogout && (
        <Button variant="ghost" size="icon" onClick={onLogout} aria-label="Logout">
          <FiLogOut size={16} />
        </Button>
      )}
    </div>
  </header>
);

export default TopBar;
