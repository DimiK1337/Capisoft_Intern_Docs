
import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

interface PublicRouteProps {
  isAuthenticated: boolean;
  children?: ReactNode;
};

const PublicRoute = ({ isAuthenticated, children }: PublicRouteProps) => {
  // A public route should be accessible when not authenticated, if already auth then go to Dashboard
  if (isAuthenticated) return <Navigate to={"/dashboard"} replace/>
  return children;
};

export default PublicRoute;