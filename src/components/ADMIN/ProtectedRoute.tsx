import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = () => {
  const { isAdmin } = useAuth();

  // Kung hindi admin, balik sa login
  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  // Kung admin, render yung child routes
  return <Outlet />;
};

export default ProtectedRoute;
