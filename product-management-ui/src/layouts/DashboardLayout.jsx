import { Outlet } from "react-router-dom";

import Sidebar from "../components/layout/Sidebar";
import TopBar from "../components/layout/TopBar";
import { DashboardActionsProvider } from "../contexts/DashboardActionsContext";

const DashboardLayout = () => (
  <DashboardActionsProvider>
    {(bar) => (
      <div className="flex h-screen overflow-hidden bg-[var(--color-background)]">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <TopBar
            title={bar.title}
            subtitle={bar.subtitle}
            onAdd={bar.onAdd}
            onLogout={bar.onLogout}
          />
          <main className="flex-1 overflow-y-auto p-4">
            <Outlet />
          </main>
        </div>
      </div>
    )}
  </DashboardActionsProvider>
);

export default DashboardLayout;
