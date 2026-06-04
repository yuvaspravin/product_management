/* eslint-disable react-refresh/only-export-components */

import { createContext, useContext, useMemo, useState } from "react";

export const DashboardActionsContext = createContext(null);

const defaultBar = {
  title: "Dashboard",
  subtitle: "",
  onAdd: null,
  onLogout: null,
};

export const DashboardActionsProvider = ({ children }) => {
  const [bar, setBar] = useState(defaultBar);

  const value = useMemo(() => ({ setBar }), []);

  return (
    <DashboardActionsContext.Provider value={value}>
      {typeof children === "function" ? children(bar) : children}
    </DashboardActionsContext.Provider>
  );
};

export const useDashboardActions = () => {
  const context = useContext(DashboardActionsContext);
  if (!context) {
    throw new Error("useDashboardActions requires DashboardActionsProvider");
  }
  return context;
};
