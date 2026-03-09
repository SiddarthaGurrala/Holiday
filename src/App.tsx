import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import PackagesPage from './pages/packages/PackagesPage';
import PackageDetailPage from './pages/packages/PackageDetailPage';
import AgentDashboardPage from './pages/agent/AgentDashboardPage';
import CreatePackagePage from './pages/agent/CreatePackagePage';
import EditPackagePage from './pages/agent/EditPackagePage';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/packages" element={<PackagesPage />} />
          <Route path="/packages/:id" element={<PackageDetailPage />} />
          
          {/* Agent Routes */}
          <Route path="/agent/dashboard" element={<AgentDashboardPage />} />
          <Route path="/agent/create-package" element={<CreatePackagePage />} />
          <Route path="/agent/edit-package/:id" element={<EditPackagePage />} />
          
          {/* Fallback Route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
 
export default App;