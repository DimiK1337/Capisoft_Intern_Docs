import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

interface PrivateRouteProps {
  isAuthenticated: boolean;
  children?: ReactNode;
};

const PrivateRoute = ({ isAuthenticated, children }: PrivateRouteProps) => {
  // A private route can only be accessed when user is auth, so if the user aint auth then make them login
  console.log("Private route, in comp tree should go to users if isAuth is true, isAutj=", isAuthenticated)
  if (!isAuthenticated) return <Navigate to={"/login"} replace/>
  return children;
}

export default PrivateRoute;