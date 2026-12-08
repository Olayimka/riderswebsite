import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AdminProvider } from './context/AdminContext';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import PricingPage from './pages/PricingPage';
import UsersPage from './pages/UsersPage';
import VerificationPage from './pages/VerificationPage';
import SupportPage from './pages/SupportPage';

export default function App() {
  return (
    <AdminProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/admin/login" replace />} />
          <Route path="/admin/login" element={<LoginPage />} />
          <Route path="/admin/register" element={<RegisterPage />} />
          <Route path="/admin/dashboard" element={<DashboardPage />} />
          <Route path="/admin/pricing" element={<PricingPage />} />
          <Route path="/admin/users" element={<UsersPage />} />
          <Route path="/admin/verification" element={<VerificationPage />} />
          <Route path="/admin/support" element={<SupportPage />} />
          <Route path="*" element={<Navigate to="/admin/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AdminProvider>
  );
}
