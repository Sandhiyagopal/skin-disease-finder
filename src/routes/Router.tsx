// Router.tsx
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Error from '../components/error/Error';
import MainLayout from '../components/layout/MainLayout';
import DashboardLayout from '../components/layout/DashboardLayout';
import Home from '../pages/home/Home';
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import SkinDiseases from '../pages/skin-disease';
import { useAuthStore } from '../stores/AuthStore';
import FAQPage from '../pages/faq/FAQPage';
import Dashboard from '../pages/dashboard/Dashboard';
import Analyzer from '../pages/analyze/Analyzer';
import Settings from '@/pages/settings/Settings';
import AccountInfo from '@/pages/account/AccountInfo';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
};

function Router() {
  return (
    <HashRouter>
      <Routes>
        {/* Public Routes with MainLayout */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/skin-diseases" element={<SkinDiseases />} />
          <Route path="/skin-diseases/:id" element={<SkinDiseases />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

        {/* Protected Routes with DashboardLayout */}
        <Route element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/profile" element={<AccountInfo />} />
          <Route path="/dashboard/settings" element={<Settings />} />
          <Route path="/analyze" element={<Analyzer />} />
          <Route path="/history" element={<Dashboard />} />
        </Route>

        {/* 404 */}
        <Route path="/*" element={<Error />} />
      </Routes>
    </HashRouter>
  );
}

export default Router;