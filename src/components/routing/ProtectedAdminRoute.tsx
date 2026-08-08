import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export function ProtectedAdminRoute() {
  const { user, loading, mode } = useAuth();

  if (loading) {
    return null;
  }

  if (!user && mode !== "preview") {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
}
