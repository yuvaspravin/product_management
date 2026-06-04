import { FiX } from "react-icons/fi";

import { cn } from "../../utils/cn";
import Button from "./Button";

const Modal = ({ open, title, subtitle, children, onClose }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="presentation"
    >
      <div
        className={cn(
          "w-full max-w-2xl overflow-hidden rounded-xl border shadow-xl",
          "border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900",
        )}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? "modal-title" : undefined}
      >
        {(title || onClose) && (
          <div className="flex items-start justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
            <div>
              {title && (
                <h2
                  id="modal-title"
                  className="text-base font-semibold text-slate-900 dark:text-slate-100"
                >
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {subtitle}
                </p>
              )}
            </div>
            {onClose && (
              <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close">
                <FiX size={18} />
              </Button>
            )}
          </div>
        )}

        <div className="p-5">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
