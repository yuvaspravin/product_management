import { FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";

import Card from "../ui/Card";

const iconByType = {
  create: FiPlus,
  update: FiEdit2,
  delete: FiTrash2,
};

const toneByType = {
  create: "text-emerald-600 dark:text-emerald-400",
  update: "text-amber-600 dark:text-amber-400",
  delete: "text-rose-600 dark:text-rose-400",
};

const RecentActivity = ({ activities }) => (
  <Card className="mb-4 p-4">
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-sm font-medium text-[var(--color-foreground)]">
        Recent activity
      </h2>
      <span className="text-[10px] text-[var(--color-muted)]">This session</span>
    </div>

    {activities.length === 0 ? (
      <p className="py-6 text-center text-xs text-[var(--color-muted)]">
        Actions you take will appear here
      </p>
    ) : (
      <ul className="space-y-2">
        {activities.map((item) => {
          const Icon = iconByType[item.type] ?? FiPlus;
          return (
            <li
              key={item.id}
              className="flex items-start gap-2.5 rounded-md px-1 py-1.5 transition-colors hover:bg-[var(--color-surface-muted)]"
            >
              <Icon
                size={14}
                className={`mt-0.5 shrink-0 ${toneByType[item.type] ?? ""}`}
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs text-[var(--color-foreground)]">
                  {item.message}
                </p>
                <p className="text-[10px] text-[var(--color-muted)]">
                  {item.time}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    )}
  </Card>
);

export default RecentActivity;
