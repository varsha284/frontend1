import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import setupDemoData from './setupDemo';
import { ThemeProvider } from './context/ThemeContext';

// Components
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import Dashboard from './components/Dashboard';
import OperatorSelection from './components/OperatorSelection';
import PlansPage from './components/PlansPage';
import RechargePage from './components/RechargePage';
import Receipt from './components/Receipt';
import AdminPage from './components/AdminPage';

// Auth Context
const AuthContext = React.createContext();

function AppContent() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [loading, setLoading] = useState(true);

 useEffect(() => {
  setupDemoData();
  setLoading(false);
}, []);


  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      <div className="App">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={!user ? <LoginPage /> : <Navigate to="/dashboard" />} />
          <Route path="/signup" element={!user ? <SignupPage /> : <Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" />} />
          <Route path="/operators" element={user ? <OperatorSelection /> : <Navigate to="/login" />} />
          <Route path="/plans/:operator" element={user ? <PlansPage /> : <Navigate to="/login" />} />
          <Route path="/recharge" element={user ? <RechargePage /> : <Navigate to="/login" />} />
          <Route path="/receipt" element={user ? <Receipt /> : <Navigate to="/login" />} />
          <Route path="/admin" element={user?.role === 'admin' ? <AdminPage /> : <Navigate to="/dashboard" />} />
        </Routes>
      </div>
    </AuthContext.Provider>
  );
}

function App() {
  return (
    <ThemeProvider>
      <Router>
        <AppContent />
      </Router>
    </ThemeProvider>
  );
}

export { AuthContext };
export default App;