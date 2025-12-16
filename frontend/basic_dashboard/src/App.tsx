// src/App.tsx
import type { ReactNode } from "react";
import {
  HashRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { AuthProvider } from "./contexts/AuthContext";
import PublicRoute from "./components/routes/PublicRoute";
import PrivateRoute from "./components/routes/PrivateRoute";

import Login from "./pages/Login";
import ReviewsPage from "./pages/reviews/Reviews";
import DashboardPage from "./pages/dashboard/Dashboard";

const createPrivateRoute = (child: ReactNode) => (
  <PrivateRoute>{child}</PrivateRoute>
);

const createPublicRoute = (child: ReactNode) => (
  <PublicRoute>{child}</PublicRoute>
);

// --- Pages using the shared layout ---



const App = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <Routes>
          {/* redirect / → /dashboard */}
          <Route index element={<Navigate to="/dashboard" replace />} />

          {/* Login stays public */}
          <Route
            path="/login"
            element={createPublicRoute(<Login />)}
          />

          {/* Protected routes */}
          <Route
            path="/dashboard"
            element={createPrivateRoute(<DashboardPage />)}
          />
          <Route
            path="/reviews"
            element={createPrivateRoute(<ReviewsPage/>)}
          />

          {/* you can add /reviews/list, /users, etc, later */}
        </Routes>
      </HashRouter>
    </AuthProvider>
  );
};

export default App;
