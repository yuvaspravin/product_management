/* eslint-disable react-refresh/only-export-components */

import { createContext, useCallback, useMemo, useRef, useState } from "react";

import ConfirmDialog from "../components/ui/ConfirmDialog";

export const ConfirmContext = createContext(null);

const defaultState = {
  open: false,
  title: "",
  description: "",
  confirmLabel: "Confirm",
  cancelLabel: "Cancel",
  variant: "danger",
};

export const ConfirmProvider = ({ children }) => {
  const [state, setState] = useState(defaultState);
  const resolveRef = useRef(null);

  const confirm = useCallback((options) => {
    return new Promise((resolve) => {
      resolveRef.current = resolve;
      setState({
        ...defaultState,
        open: true,
        ...options,
      });
    });
  }, []);

  const close = useCallback((result) => {
    setState((prev) => ({ ...prev, open: false }));
    resolveRef.current?.(result);
    resolveRef.current = null;
  }, []);

  const value = useMemo(() => ({ confirm }), [confirm]);

  return (
    <ConfirmContext.Provider value={value}>
      {children}
      <ConfirmDialog
        open={state.open}
        title={state.title}
        description={state.description}
        confirmLabel={state.confirmLabel}
        cancelLabel={state.cancelLabel}
        variant={state.variant}
        onConfirm={() => close(true)}
        onCancel={() => close(false)}
      />
    </ConfirmContext.Provider>
  );
};
