import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Index from './pages/Index';
import Login from './pages/auth/Login';
import RegisterType from './pages/auth/RegisterType';
import RegisterDetails from './pages/auth/RegisterDetails';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';
import EmailVerification from './pages/auth/EmailVerification';
import InviteModalPage from './pages/components/InviteModalPage';

// Admin
import Dashboard from './pages/admin/Dashboard';
import Plans from './pages/admin/Plans';
import AuditLog from './pages/admin/AuditLog';
import Companies from './pages/admin/Companies';
import SystemSettings from './pages/admin/SystemSettings';

// Manager
import ManagerDashboard from './pages/manager/ManagerDashboard';
import PropertyInventory from './pages/manager/PropertyInventory';
import LeaseDetail from './pages/manager/LeaseDetail';
import TicketDetail from './pages/manager/TicketDetail';

// Tenant
import TenantDashboard from './pages/tenant/TenantDashboard';
import MaintenanceRequest from './pages/tenant/MaintenanceRequest';
import TenantOnboarding from './pages/tenant/TenantOnboarding';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Index />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<RegisterType />} />
        <Route path="/register/details" element={<RegisterDetails />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/verify-email" element={<EmailVerification />} />

        {/* Admin */}
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/admin/plans" element={<Plans />} />
        <Route path="/admin/audit-log" element={<AuditLog />} />
        <Route path="/admin/companies" element={<Companies />} />
        <Route path="/admin/system" element={<SystemSettings />} />

        {/* Manager */}
        <Route path="/manager" element={<ManagerDashboard />} />
        <Route path="/manager/properties" element={<PropertyInventory />} />
        <Route path="/manager/leases/detail" element={<LeaseDetail />} />
        <Route path="/manager/maintenance/detail" element={<TicketDetail />} />

        {/* Tenant */}
        <Route path="/tenant" element={<TenantDashboard />} />
        <Route path="/tenant/maintenance" element={<MaintenanceRequest />} />
        <Route path="/tenant/onboarding" element={<TenantOnboarding />} />

        {/* Components */}
        <Route path="/components/invite-modal" element={<InviteModalPage />} />
      </Routes>
    </Router>
  );
}

export default App;
