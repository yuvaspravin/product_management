import { useEffect } from "react";

import { useDashboardActions } from "../contexts/DashboardActionsContext";

const useRegisterDashboardBar = (config) => {
  const { setBar } = useDashboardActions();

  useEffect(() => {
    setBar((prev) => ({ ...prev, ...config }));
    return () => {
      setBar({
        title: "Dashboard",
        subtitle: "",
        onAdd: null,
        onLogout: null,
      });
    };
  }, [
    setBar,
    config.title,
    config.subtitle,
    config.onAdd,
    config.onLogout,
  ]);
};

export default useRegisterDashboardBar;
