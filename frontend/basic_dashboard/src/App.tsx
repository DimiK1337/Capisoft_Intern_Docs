import { type ReactNode } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';

// Pages to import
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Users from './pages/Users';
import PublicRoute from './components/routes/PublicRoute';
import PrivateRoute from './components/routes/PrivateRoute';
import { AuthProvider } from './contexts/AuthContext';


const App = () => {
  const createPrivateRoute = (child: ReactNode) => <PrivateRoute>{child}</PrivateRoute>
  const createPublicRoute = (child: ReactNode) => <PublicRoute>{child}</PublicRoute>

  return (
    <div>
      <AuthProvider>
        <HashRouter>
          <Routes>
            <Route index element={createPublicRoute(<Login/>)} />
            <Route path='/login' element={createPublicRoute(<Login/>)} />
            <Route path='/dashboard' element={createPrivateRoute(<Dashboard/>)} />
            <Route path='/users' element={createPrivateRoute(<Users/>)} />
          </Routes>
        </HashRouter>
      </AuthProvider>
    </div>
  );
};

export default App;
