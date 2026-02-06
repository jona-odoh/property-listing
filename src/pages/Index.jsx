import React from 'react';
import { Link } from 'react-router-dom';

const Index = () => {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">PropManage SaaS - Screens</h1>

      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-semibold mb-4 border-b pb-2">Authentication & Onboarding</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link to="/login" className="p-4 border rounded hover:bg-gray-50 dark:hover:bg-gray-800">
              <h3 className="font-bold">Login</h3>
              <p className="text-sm text-gray-500">Screen 32</p>
            </Link>
            <Link to="/register" className="p-4 border rounded hover:bg-gray-50 dark:hover:bg-gray-800">
              <h3 className="font-bold">Register (Type)</h3>
              <p className="text-sm text-gray-500">Screen 6</p>
            </Link>
            <Link to="/register/details" className="p-4 border rounded hover:bg-gray-50 dark:hover:bg-gray-800">
              <h3 className="font-bold">Register (Details)</h3>
              <p className="text-sm text-gray-500">Screen 33</p>
            </Link>
            <Link to="/forgot-password" className="p-4 border rounded hover:bg-gray-50 dark:hover:bg-gray-800">
              <h3 className="font-bold">Forgot Password</h3>
              <p className="text-sm text-gray-500">Screen 5</p>
            </Link>
            <Link to="/reset-password" className="p-4 border rounded hover:bg-gray-50 dark:hover:bg-gray-800">
              <h3 className="font-bold">Reset Password</h3>
              <p className="text-sm text-gray-500">Screen 3</p>
            </Link>
            <Link to="/verify-email" className="p-4 border rounded hover:bg-gray-50 dark:hover:bg-gray-800">
              <h3 className="font-bold">Email Verification</h3>
              <p className="text-sm text-gray-500">Screen 23</p>
            </Link>
            <Link to="/tenant/onboarding" className="p-4 border rounded hover:bg-gray-50 dark:hover:bg-gray-800">
              <h3 className="font-bold">Tenant Onboarding</h3>
              <p className="text-sm text-gray-500">Screen 30</p>
            </Link>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4 border-b pb-2">Super Admin</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link to="/admin" className="p-4 border rounded hover:bg-gray-50 dark:hover:bg-gray-800">
              <h3 className="font-bold">Admin Dashboard</h3>
              <p className="text-sm text-gray-500">Screen 28</p>
            </Link>
            <Link to="/admin/companies" className="p-4 border rounded hover:bg-gray-50 dark:hover:bg-gray-800">
              <h3 className="font-bold">Company Management</h3>
              <p className="text-sm text-gray-500">Screen 27</p>
            </Link>
            <Link to="/admin/plans" className="p-4 border rounded hover:bg-gray-50 dark:hover:bg-gray-800">
              <h3 className="font-bold">Plans & Pricing</h3>
              <p className="text-sm text-gray-500">Screen 1</p>
            </Link>
            <Link to="/admin/audit-log" className="p-4 border rounded hover:bg-gray-50 dark:hover:bg-gray-800">
              <h3 className="font-bold">Audit Log</h3>
              <p className="text-sm text-gray-500">Screen 2</p>
            </Link>
            <Link to="/admin/system" className="p-4 border rounded hover:bg-gray-50 dark:hover:bg-gray-800">
              <h3 className="font-bold">System Settings</h3>
              <p className="text-sm text-gray-500">Screen 31</p>
            </Link>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4 border-b pb-2">Property Manager</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link to="/manager" className="p-4 border rounded hover:bg-gray-50 dark:hover:bg-gray-800">
              <h3 className="font-bold">Manager Dashboard</h3>
              <p className="text-sm text-gray-500">Screen 10</p>
            </Link>
            <Link to="/manager/properties" className="p-4 border rounded hover:bg-gray-50 dark:hover:bg-gray-800">
              <h3 className="font-bold">Property Inventory</h3>
              <p className="text-sm text-gray-500">Screen 37</p>
            </Link>
            <Link to="/manager/leases/detail" className="p-4 border rounded hover:bg-gray-50 dark:hover:bg-gray-800">
              <h3 className="font-bold">Lease Detail</h3>
              <p className="text-sm text-gray-500">Screen 16</p>
            </Link>
            <Link to="/manager/maintenance/detail" className="p-4 border rounded hover:bg-gray-50 dark:hover:bg-gray-800">
              <h3 className="font-bold">Ticket Detail</h3>
              <p className="text-sm text-gray-500">Screen 18</p>
            </Link>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4 border-b pb-2">Tenant</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link to="/tenant" className="p-4 border rounded hover:bg-gray-50 dark:hover:bg-gray-800">
              <h3 className="font-bold">Tenant Dashboard</h3>
              <p className="text-sm text-gray-500">Screen 38</p>
            </Link>
            <Link to="/tenant/maintenance" className="p-4 border rounded hover:bg-gray-50 dark:hover:bg-gray-800">
              <h3 className="font-bold">Maintenance Request</h3>
              <p className="text-sm text-gray-500">Screen 9</p>
            </Link>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold mb-4 border-b pb-2">Components (Preview)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <Link to="/components/invite-modal" className="p-4 border rounded hover:bg-gray-50 dark:hover:bg-gray-800">
              <h3 className="font-bold">Invite Modal</h3>
              <p className="text-sm text-gray-500">Screen 35</p>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Index;
