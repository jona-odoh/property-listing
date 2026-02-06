import React, { useState } from 'react';
import AdminLayout from '../../layouts/AdminLayout';

const Plans = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(true);

  return (
    <AdminLayout>
      <div className="flex flex-col lg:flex-row gap-8 p-8 h-full">
        {/* Plans List Section */}
        <div className="flex-1">
          {/* Page Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-1">
              <h1 className="text-3xl lg:text-4xl font-black text-slate-900 dark:text-white tracking-tight">Plan & Pricing Configuration</h1>
              <p className="text-slate-500 dark:text-slate-400 text-lg">Manage your SaaS subscription tiers, feature access, and Paystack integration.</p>
            </div>
            <button className="flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg transition-all shadow-lg shadow-primary/25">
              <span className="material-symbols-outlined">add_circle</span>
              <span>Add New Plan</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {/* Starter Plan Card */}
            <div className="group relative flex flex-col p-6 bg-white dark:bg-card-dark border border-slate-200 dark:border-border-dark rounded-xl hover:shadow-xl hover:border-primary/30 transition-all">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Starter</h3>
                <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-green-600 bg-green-50 dark:bg-green-900/20 rounded-full">Active</span>
              </div>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-black text-slate-900 dark:text-white">$99</span>
                <span className="text-slate-500 font-medium">/mo</span>
              </div>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                  <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                  <span>Up to 50 Properties</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                  <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                  <span>5 User Seats</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                  <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                  <span>Standard Support</span>
                </div>
              </div>
              <button
                className="mt-auto w-full py-2.5 px-4 bg-slate-50 dark:bg-border-dark hover:bg-primary hover:text-white text-slate-700 dark:text-slate-300 font-bold rounded-lg transition-all flex items-center justify-center gap-2"
                onClick={() => setIsDrawerOpen(true)}
              >
                <span className="material-symbols-outlined text-lg">edit</span>
                Edit Plan
              </button>
            </div>
            {/* Professional Plan Card (Featured) */}
            <div className="group relative flex flex-col p-6 bg-white dark:bg-card-dark border-2 border-primary rounded-xl shadow-xl shadow-primary/5 transition-all">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-white text-xs font-bold rounded-full">MOST POPULAR</div>
              <div className="flex items-center justify-between mb-4 mt-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Professional</h3>
                <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-green-600 bg-green-50 dark:bg-green-900/20 rounded-full">Active</span>
              </div>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-black text-slate-900 dark:text-white">$249</span>
                <span className="text-slate-500 font-medium">/mo</span>
              </div>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                  <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                  <span>Up to 200 Properties</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                  <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                  <span>20 User Seats</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                  <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                  <span>Priority Support</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                  <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                  <span>Advanced Analytics</span>
                </div>
              </div>
              <button
                className="mt-auto w-full py-2.5 px-4 bg-primary text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
                onClick={() => setIsDrawerOpen(true)}
              >
                <span className="material-symbols-outlined text-lg">edit</span>
                Edit Plan
              </button>
            </div>
            {/* Enterprise Plan Card */}
            <div className="group relative flex flex-col p-6 bg-white dark:bg-card-dark border border-slate-200 dark:border-border-dark rounded-xl hover:shadow-xl hover:border-primary/30 transition-all">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Enterprise</h3>
                <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-green-600 bg-green-50 dark:bg-green-900/20 rounded-full">Active</span>
              </div>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-black text-slate-900 dark:text-white">$599</span>
                <span className="text-slate-500 font-medium">/mo</span>
              </div>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                  <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                  <span>Unlimited Properties</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                  <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                  <span>Unlimited User Seats</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                  <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                  <span>24/7 Dedicated Support</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                  <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                  <span>Custom Integrations</span>
                </div>
              </div>
              <button
                className="mt-auto w-full py-2.5 px-4 bg-slate-50 dark:bg-border-dark hover:bg-primary hover:text-white text-slate-700 dark:text-slate-300 font-bold rounded-lg transition-all flex items-center justify-center gap-2"
                onClick={() => setIsDrawerOpen(true)}
              >
                <span className="material-symbols-outlined text-lg">edit</span>
                Edit Plan
              </button>
            </div>
          </div>

          {/* Configuration Tips / Help Section */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-slate-100 dark:bg-card-dark rounded-xl border border-dashed border-slate-300 dark:border-border-dark">
                <span className="material-symbols-outlined text-primary mb-4">sync_alt</span>
                <h4 className="font-bold text-slate-900 dark:text-white mb-2">Sync with Paystack</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400">Ensure the Plan ID exactly matches the code in your Paystack dashboard to avoid payment failures.</p>
            </div>
            <div className="p-6 bg-slate-100 dark:bg-card-dark rounded-xl border border-dashed border-slate-300 dark:border-border-dark">
                <span className="material-symbols-outlined text-primary mb-4">toggle_on</span>
                <h4 className="font-bold text-slate-900 dark:text-white mb-2">Granular Control</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400">Toggling features will instantly update the interface for all subscribers under that specific plan.</p>
            </div>
            <div className="p-6 bg-slate-100 dark:bg-card-dark rounded-xl border border-dashed border-slate-300 dark:border-border-dark">
                <span className="material-symbols-outlined text-primary mb-4">history</span>
                <h4 className="font-bold text-slate-900 dark:text-white mb-2">Version Control</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400">Existing subscribers will maintain their current price if changed, unless manually migrated.</p>
            </div>
          </div>
        </div>

        {/* Edit Side Drawer (Config Sidepanel) */}
        {isDrawerOpen && (
          <aside className="w-full lg:w-[400px] flex flex-col bg-white dark:bg-card-dark border border-slate-200 dark:border-border-dark rounded-xl shadow-2xl overflow-hidden h-fit sticky top-4">
            <div className="p-6 border-b border-slate-200 dark:border-border-dark bg-slate-50 dark:bg-background-dark/50">
              <div className="flex items-center justify-between mb-1">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Edit Professional Plan</h2>
                <button
                  className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-colors"
                  onClick={() => setIsDrawerOpen(false)}
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-xs font-mono">ID: PLAN_PR_2024_08X</p>
            </div>
            <div className="p-6 space-y-8 overflow-y-auto max-h-[calc(100vh-200px)] custom-scrollbar">
              {/* General Info */}
              <section className="space-y-4">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Pricing & ID</h4>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Monthly Price (USD)</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                      <input className="w-full pl-7 pr-4 py-2 bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" type="number" defaultValue="249" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5 flex items-center justify-between">
                        Paystack Plan ID
                        <span className="material-symbols-outlined text-slate-400 text-sm cursor-help" title="Critical: Sync this ID with your Paystack dashboard">info</span>
                    </label>
                    <input className="w-full px-4 py-2 bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark rounded-lg font-mono text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" type="text" defaultValue="PLN_v5f6r7t8y9u0" />
                  </div>
                </div>
              </section>
              {/* Usage Limits */}
              <section className="space-y-4">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Limits</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Properties</label>
                    <input className="w-full px-4 py-2 bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark rounded-lg focus:ring-2 focus:ring-primary/20 outline-none" type="number" defaultValue="200" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">User Seats</label>
                    <input className="w-full px-4 py-2 bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark rounded-lg focus:ring-2 focus:ring-primary/20 outline-none" type="number" defaultValue="20" />
                  </div>
                </div>
              </section>
              {/* Feature Toggles */}
              <section className="space-y-4">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Feature Toggles</h4>
                <div className="space-y-3">
                  <label className="flex items-center justify-between p-3 bg-slate-50 dark:bg-background-dark/50 rounded-lg cursor-pointer hover:bg-slate-100 dark:hover:bg-background-dark transition-colors">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-slate-500">description</span>
                      <span className="text-sm font-medium">Lease Management</span>
                    </div>
                    <div className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-11 h-6 bg-slate-300 dark:bg-slate-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </div>
                  </label>
                  <label className="flex items-center justify-between p-3 bg-slate-50 dark:bg-background-dark/50 rounded-lg cursor-pointer hover:bg-slate-100 dark:hover:bg-background-dark transition-colors">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-slate-500">payments</span>
                      <span className="text-sm font-medium">Automated Billing</span>
                    </div>
                    <div className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-11 h-6 bg-slate-300 dark:bg-slate-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </div>
                  </label>
                  <label className="flex items-center justify-between p-3 bg-slate-50 dark:bg-background-dark/50 rounded-lg cursor-pointer hover:bg-slate-100 dark:hover:bg-background-dark transition-colors">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-slate-500">analytics</span>
                      <span className="text-sm font-medium">Advanced Analytics</span>
                    </div>
                    <div className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-11 h-6 bg-slate-300 dark:bg-slate-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </div>
                  </label>
                  <label className="flex items-center justify-between p-3 bg-slate-50 dark:bg-background-dark/50 rounded-lg cursor-pointer hover:bg-slate-100 dark:hover:bg-background-dark transition-colors opacity-60">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-slate-500">support_agent</span>
                      <span className="text-sm font-medium">API Access</span>
                    </div>
                    <div className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-slate-300 dark:bg-slate-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </div>
                  </label>
                </div>
              </section>
            </div>
            <div className="p-6 border-t border-slate-200 dark:border-border-dark flex items-center gap-3">
              <button className="flex-1 py-3 px-4 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg transition-all shadow-md shadow-primary/20">
                Save Changes
              </button>
              <button
                className="px-4 py-3 bg-slate-100 dark:bg-background-dark hover:bg-slate-200 dark:hover:bg-background-dark/80 text-slate-600 dark:text-slate-300 font-bold rounded-lg transition-all"
                onClick={() => setIsDrawerOpen(false)}
              >
                Cancel
              </button>
            </div>
          </aside>
        )}
      </div>
    </AdminLayout>
  );
};

export default Plans;
