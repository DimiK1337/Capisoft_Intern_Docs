import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

interface PrivateRouteProps {
  children?: ReactNode;
};

const PrivateRoute = ({ children }: PrivateRouteProps) => {
  // A private route can only be accessed when user is auth, so if the user aint auth then make them login
  const { isAuthenticated } = useAuth()
  if (!isAuthenticated) return <Navigate to={"/login"} replace/>
  return children;
}

export default PrivateRoute;