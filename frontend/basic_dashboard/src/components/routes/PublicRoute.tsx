
import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

interface PublicRouteProps {
  children?: ReactNode;
};

const PublicRoute = ({ children }: PublicRouteProps) => {
  const { isAuthenticated } = useAuth()

  // A public route should be accessible when not authenticated, if already auth then go to Dashboard
  if (isAuthenticated) return <Navigate to={"/dashboard"} replace/>
  return children;
};

export default PublicRoute;