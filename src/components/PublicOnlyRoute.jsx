import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../auth.jsx";

export default function PublicOnlyRoute() {
  const { user } = useAuth();
  const location = useLocation();

  if (user) {
    const destination = location.state?.from?.pathname || "/movies";
    return <Navigate to={destination} replace />;
  }

  return <Outlet />;
}