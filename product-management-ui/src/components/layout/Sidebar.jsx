import { NavLink } from "react-router-dom";
import { FiBox, FiLayers } from "react-icons/fi";

import useAuth from "../../hooks/useAuth";
import { cn } from "../../utils/cn";
import Badge from "../ui/Badge";

const navItems = [
  { to: "/", label: "Products", icon: FiBox, end: true },
];

const Sidebar = () => {
  const { user } = useAuth();

  return (
    <aside
      className={cn(
        "hidden w-[220px] shrink-0 flex-col border-r md:flex",
        "border-[var(--color-sidebar-border)] bg-[var(--color-sidebar)]",
      )}
    >
      <div className="electron-drag flex h-12 items-center gap-2 border-b border-[var(--color-sidebar-border)] px-4">
        <div className="electron-no-drag flex h-7 w-7 items-center justify-center rounded-md bg-[var(--color-accent)] text-[var(--color-accent-foreground)]">
          <FiLayers size={14} />
        </div>
        <div className="electron-no-drag min-w-0">
          <p className="truncate text-sm font-semibold text-[var(--color-foreground)]">
            Inventory
          </p>
          <p className="truncate text-[10px] text-[var(--color-muted)]">
            Product OS
          </p>
        </div>
      </div>

      <nav className="electron-no-drag flex-1 space-y-0.5 p-2">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              [
                "flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-[var(--color-surface-muted)] text-[var(--color-foreground)]"
                  : "text-[var(--color-muted)] hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-foreground)]",
              ].join(" ")
            }
          >
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="electron-no-drag border-t border-[var(--color-sidebar-border)] p-3">
        <p className="truncate text-xs font-medium text-[var(--color-foreground)]">
          {user?.username}
        </p>
        <Badge variant="default" className="mt-1.5">
          {user?.role}
        </Badge>
      </div>
    </aside>
  );
};

export default Sidebar;
