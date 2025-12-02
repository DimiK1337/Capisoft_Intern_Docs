import { useState } from 'react'

import { HashRouter, Routes, Route } from 'react-router-dom';

// Pages to import
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Users from './pages/Users';
import PublicRoute from './components/routes/PublicRoute';
import PrivateRoute from './components/routes/PrivateRoute';


const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false); // Assume user is not 

  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => setIsAuthenticated(false);

  return (
    <div>
      <HashRouter>
        <Routes>
          <Route index element={
            <PublicRoute isAuthenticated={isAuthenticated}>
              <Login onLogin={handleLogin} />
            </PublicRoute>} />

          <Route path='/login' element={
            <PublicRoute isAuthenticated={isAuthenticated}>
              <Login onLogin={handleLogin} />
            </PublicRoute>}
          />
          <Route path='/dashboard' element={
            <PrivateRoute isAuthenticated={isAuthenticated}>
              <Dashboard onLogout={handleLogout} />
            </PrivateRoute>}
          />
          <Route path='/users' element={
            <PrivateRoute isAuthenticated={isAuthenticated}>
              <Users onLogout={handleLogout} />
            </PrivateRoute>}
          />
        </Routes>
      </HashRouter>
    </div>
  );
};

export default App;
