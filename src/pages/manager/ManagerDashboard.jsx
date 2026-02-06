import React from 'react';
import ManagerLayout from '../../layouts/ManagerLayout';

const ManagerDashboard = () => {
  return (
    <ManagerLayout>
      <div className="mb-8">
        <h2 className="text-2xl font-bold">Dashboard Overview</h2>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-blue-50 dark:bg-blue-900/30 text-primary rounded-lg">
              <span className="material-symbols-outlined">apartment</span>
            </div>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 px-2 py-1 rounded-full">+2 new</span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Total Properties</p>
          <h3 className="text-3xl font-bold mt-1 tracking-tight">24</h3>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-purple-50 dark:bg-purple-900/30 text-purple-600 rounded-lg">
              <span className="material-symbols-outlined">assignment</span>
            </div>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 px-2 py-1 rounded-full">+12%</span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Active Leases</p>
          <h3 className="text-3xl font-bold mt-1 tracking-tight">182</h3>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-orange-50 dark:bg-orange-900/30 text-orange-600 rounded-lg">
              <span className="material-symbols-outlined">pie_chart</span>
            </div>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 px-2 py-1 rounded-full">Optimal</span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Occupancy Rate</p>
          <h3 className="text-3xl font-bold mt-1 tracking-tight">94.2%</h3>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 rounded-lg">
              <span className="material-symbols-outlined">account_balance_wallet</span>
            </div>
            <span className="text-xs font-bold text-red-600 bg-red-50 dark:bg-red-900/30 px-2 py-1 rounded-full">-1.2%</span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Monthly Revenue</p>
          <h3 className="text-3xl font-bold mt-1 tracking-tight">$42,500</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Lease Expirations Widget */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-lg font-bold">Lease Expirations</h3>
              <button className="text-primary text-sm font-bold hover:underline">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 dark:bg-slate-800/50">
                  <tr>
                    <th className="px-6 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Tenant</th>
                    <th className="px-6 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Unit</th>
                    <th className="px-6 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Expiry Date</th>
                    <th className="px-6 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Urgency</th>
                    <th className="px-6 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="size-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-slate-600 text-xs">JD</div>
                        <span className="text-sm font-semibold">John Doe</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-slate-400">Unit 4B - Oak Ridge</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-slate-400">Oct 15, 2023</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">Critical</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <button className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded">
                        <span className="material-symbols-outlined text-slate-400">more_vert</span>
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="size-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-slate-600 text-xs">JS</div>
                        <span className="text-sm font-semibold">Jane Smith</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-slate-400">Unit 12A - Skyline</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-slate-400">Nov 01, 2023</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400">Soon</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <button className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded">
                        <span className="material-symbols-outlined text-slate-400">more_vert</span>
                      </button>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="size-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-slate-600 text-xs">RB</div>
                        <span className="text-sm font-semibold">Robert Brown</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-slate-400">Unit 2C - Pine View</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-slate-400">Dec 20, 2023</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">Healthy</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <button className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded">
                        <span className="material-symbols-outlined text-slate-400">more_vert</span>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          {/* Quick Action Shortcuts */}
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-3 p-6 bg-primary text-white rounded-xl shadow-lg shadow-primary/20 hover:bg-blue-700 transition-all">
              <span className="material-symbols-outlined">add_circle</span>
              <span className="font-bold">Add New Property</span>
            </button>
            <button className="flex items-center justify-center gap-3 p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all font-bold">
              <span className="material-symbols-outlined text-primary">edit_document</span>
              <span>Create New Lease</span>
            </button>
          </div>
        </div>
        {/* Recent Activity Feed */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-lg font-bold">Recent Activity</h3>
            </div>
            <div className="p-6">
              <ul className="space-y-6">
                <li className="relative flex gap-4">
                  <span className="absolute left-[13px] top-8 bottom-[-24px] w-[2px] bg-slate-100 dark:bg-slate-800"></span>
                  <div className="size-7 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 flex items-center justify-center shrink-0 z-10">
                    <span className="material-symbols-outlined text-[18px]">check_circle</span>
                  </div>
                  <div className="pb-2">
                    <p className="text-sm font-semibold">Rent Payment Received</p>
                    <p className="text-xs text-slate-500 mt-0.5">John Doe (Unit 4B) paid $1,250.00</p>
                    <p className="text-[10px] text-slate-400 mt-2 font-medium uppercase">2 hours ago</p>
                  </div>
                </li>
                <li className="relative flex gap-4">
                  <span className="absolute left-[13px] top-8 bottom-[-24px] w-[2px] bg-slate-100 dark:bg-slate-800"></span>
                  <div className="size-7 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 flex items-center justify-center shrink-0 z-10">
                    <span className="material-symbols-outlined text-[18px]">build</span>
                  </div>
                  <div className="pb-2">
                    <p className="text-sm font-semibold">Maintenance Request</p>
                    <p className="text-xs text-slate-500 mt-0.5">New request: Sink leak in Unit 12A</p>
                    <p className="text-[10px] text-slate-400 mt-2 font-medium uppercase">5 hours ago</p>
                  </div>
                </li>
                <li className="relative flex gap-4">
                  <span className="absolute left-[13px] top-8 bottom-[-24px] w-[2px] bg-slate-100 dark:bg-slate-800"></span>
                  <div className="size-7 rounded-full bg-blue-100 dark:bg-blue-900/30 text-primary flex items-center justify-center shrink-0 z-10">
                    <span className="material-symbols-outlined text-[18px]">person_add</span>
                  </div>
                  <div className="pb-2">
                    <p className="text-sm font-semibold">New Applicant</p>
                    <p className="text-xs text-slate-500 mt-0.5">Sarah Wilson applied for Unit 2C</p>
                    <p className="text-[10px] text-slate-400 mt-2 font-medium uppercase">Yesterday</p>
                  </div>
                </li>
                <li className="relative flex gap-4">
                  <div className="size-7 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-600 flex items-center justify-center shrink-0 z-10">
                    <span className="material-symbols-outlined text-[18px]">draw</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Lease Signed</p>
                    <p className="text-xs text-slate-500 mt-0.5">Mike Ross signed renewal for 1 year</p>
                    <p className="text-[10px] text-slate-400 mt-2 font-medium uppercase">Yesterday</p>
                  </div>
                </li>
              </ul>
              <button className="w-full mt-6 py-2.5 text-sm font-bold border border-slate-200 dark:border-slate-800 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                View Activity Log
              </button>
            </div>
          </div>
          {/* Ad/Promotion Card */}
          <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 p-6 text-white border border-slate-800">
            <div className="relative z-10">
              <h4 className="text-lg font-bold mb-2">Automate Payments</h4>
              <p className="text-xs text-slate-300 leading-relaxed mb-4">Set up recurring ACH payments for your tenants and reduce late fees by 40%.</p>
              <button className="px-4 py-2 bg-white text-slate-900 text-xs font-bold rounded-lg hover:bg-slate-100 transition-colors">Learn More</button>
            </div>
            <div className="absolute -bottom-4 -right-4 opacity-10">
              <span className="material-symbols-outlined text-[120px]">account_balance</span>
            </div>
          </div>
        </div>
      </div>
    </ManagerLayout>
  );
};

export default ManagerDashboard;
