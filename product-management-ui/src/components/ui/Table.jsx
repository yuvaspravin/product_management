import { cn } from "../../utils/cn";
import Spinner from "./Spinner";

const SkeletonRows = ({ columns, rows = 5 }) =>
  Array.from({ length: rows }).map((_, rowIndex) => (
    <tr key={`skeleton-${rowIndex}`} className="border-b border-slate-100 dark:border-slate-800">
      {columns.map((column) => (
        <td key={column.key} className="px-4 py-3">
          <div className="h-4 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
        </td>
      ))}
    </tr>
  ));

const Table = ({
  columns,
  data,
  loading = false,
  emptyMessage = "No records found",
  emptyIcon: EmptyIcon,
}) => {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border shadow-sm",
        "border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/60",
      )}
    >
      <div className="max-h-[calc(100vh-12rem)] overflow-auto">
        <table className="w-full min-w-[640px] border-collapse">
          <thead className="sticky top-0 z-10">
            <tr
              className={cn(
                "border-b backdrop-blur-sm",
                "border-slate-200 bg-slate-100/95 dark:border-slate-800 dark:bg-slate-950/95",
              )}
            >
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400"
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <SkeletonRows columns={columns} />
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-16 text-center">
                  <div className="flex flex-col items-center gap-2">
                    {EmptyIcon && (
                      <EmptyIcon className="text-slate-300 dark:text-slate-600" size={32} />
                    )}
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {emptyMessage}
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              data.map((row, rowIndex) => (
                <tr
                  key={row.id ?? rowIndex}
                  className="border-b border-slate-100 transition-colors hover:bg-slate-100/60 dark:border-slate-800/80 dark:hover:bg-slate-800/40"
                >
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className="px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300"
                    >
                      {column.render ? column.render(row) : row[column.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {loading && data.length > 0 && (
        <div className="flex items-center justify-center gap-2 border-t border-slate-200 py-2 text-xs text-slate-500 dark:border-slate-800">
          <Spinner size="sm" />
          Refreshing...
        </div>
      )}
    </div>
  );
};

export default Table;
