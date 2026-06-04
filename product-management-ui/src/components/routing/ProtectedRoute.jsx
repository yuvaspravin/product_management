import { Navigate, Outlet } from "react-router-dom";

import useAuth from "../../hooks/useAuth";
import Spinner from "../ui/Spinner";

const ProtectedRoute = () => {
  const { isAuthenticated, authLoading } = useAuth();

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
