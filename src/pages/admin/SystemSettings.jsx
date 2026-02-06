import React from 'react';
import AdminLayout from '../../layouts/AdminLayout';

const SystemSettings = () => {
  return (
    <AdminLayout>
      <div className="flex h-full">
        {/* Settings Sidebar */}
        <aside className="w-72 bg-white dark:bg-background-dark border-r border-slate-200 dark:border-border-dark flex flex-col justify-between py-6">
          <div>
            <div className="px-6 mb-6">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Platform Config</h3>
            </div>
            <nav className="space-y-1">
              <a className="flex items-center gap-3 px-6 py-3 text-slate-900 dark:text-white bg-slate-50 dark:bg-card-dark border-l-4 border-primary transition-colors" href="#">
                <span className="material-symbols-outlined text-primary">settings</span>
                <span className="text-sm font-medium">General Settings</span>
              </a>
              <a className="flex items-center gap-3 px-6 py-3 text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-card-dark transition-colors" href="#">
                <span className="material-symbols-outlined">lock</span>
                <span className="text-sm font-medium">Authentication</span>
              </a>
              <a className="flex items-center gap-3 px-6 py-3 text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-card-dark transition-colors" href="#">
                <span className="material-symbols-outlined">extension</span>
                <span className="text-sm font-medium">API & Integrations</span>
              </a>
              <a className="flex items-center gap-3 px-6 py-3 text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-card-dark transition-colors" href="#">
                <span className="material-symbols-outlined">mail</span>
                <span className="text-sm font-medium">Email Templates</span>
              </a>
              <a className="flex items-center gap-3 px-6 py-3 text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-card-dark transition-colors" href="#">
                <span className="material-symbols-outlined">construction</span>
                <span className="text-sm font-medium">Maintenance Mode</span>
              </a>
            </nav>
          </div>
          <div className="px-6">
            <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-primary text-sm">cloud_done</span>
                <span className="text-xs font-bold text-primary uppercase leading-none">System Healthy</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                All services are operational. Next update in 4h 12m.
              </p>
            </div>
          </div>
        </aside>

        {/* Settings Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-4xl mx-auto pb-20">
            {/* Page Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">General Settings</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1">Configure global parameters and branding for the entire SaaS environment.</p>
              </div>
              <button className="bg-primary hover:bg-blue-600 text-white font-bold py-2.5 px-6 rounded-lg transition-all shadow-lg shadow-primary/20 flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">save</span>
                Save Changes
              </button>
            </div>

            <div className="space-y-6">
              {/* Global Platform Section */}
              <section className="bg-white dark:bg-card-dark border border-slate-200 dark:border-border-dark rounded-xl overflow-hidden shadow-sm">
                <div className="px-6 py-4 border-b border-slate-200 dark:border-border-dark bg-slate-50 dark:bg-white/5">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Global Platform Configurations</h3>
                </div>
                <div className="p-6 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Site Name</label>
                      <input className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark rounded-lg px-4 py-2.5 text-slate-900 dark:text-white focus:ring-primary focus:border-primary transition-all" type="text" defaultValue="PropLink Enterprise" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Support Email</label>
                      <input className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark rounded-lg px-4 py-2.5 text-slate-900 dark:text-white focus:ring-primary focus:border-primary transition-all" type="email" defaultValue="support@proplink-platform.com" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Default Currency</label>
                      <select className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark rounded-lg px-4 py-2.5 text-slate-900 dark:text-white focus:ring-primary focus:border-primary transition-all appearance-none">
                        <option value="USD">USD - United States Dollar</option>
                        <option value="EUR">EUR - Euro</option>
                        <option value="GBP">GBP - British Pound</option>
                        <option value="AUD">AUD - Australian Dollar</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Time Zone</label>
                      <select className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark rounded-lg px-4 py-2.5 text-slate-900 dark:text-white focus:ring-primary focus:border-primary transition-all appearance-none">
                        <option value="UTC">UTC - Coordinated Universal Time</option>
                        <option value="EST">EST - Eastern Standard Time</option>
                        <option value="PST">PST - Pacific Standard Time</option>
                      </select>
                    </div>
                  </div>
                </div>
              </section>

              {/* Maintenance Mode Section */}
              <section className="bg-white dark:bg-card-dark border border-slate-200 dark:border-border-dark rounded-xl overflow-hidden shadow-sm">
                <div className="px-6 py-4 border-b border-slate-200 dark:border-border-dark flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-amber-500">warning</span>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Maintenance Mode</h3>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input className="sr-only peer" type="checkbox" />
                    <div className="w-11 h-6 bg-slate-200 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
                <div className="p-6 space-y-4">
                  <p className="text-sm text-slate-500 dark:text-slate-400">When active, the platform will be inaccessible to all users except Super Admins. Visitors will see the message below.</p>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Public Maintenance Message</label>
                    <textarea className="w-full bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:ring-primary focus:border-primary transition-all resize-none" placeholder="Enter message for users..." rows="4" defaultValue="PropLink is currently undergoing scheduled maintenance. We expect to be back online at 04:00 AM UTC. Thank you for your patience."></textarea>
                  </div>
                </div>
              </section>

              {/* Authentication Preview Card */}
              <section className="bg-white dark:bg-card-dark border border-slate-200 dark:border-border-dark rounded-xl opacity-60 shadow-sm">
                <div className="px-6 py-4 border-b border-slate-200 dark:border-border-dark flex items-center justify-between bg-slate-50 dark:bg-white/5">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Authentication Rules (Preview)</h3>
                  <button className="text-primary text-sm font-bold hover:underline">Manage Rules</button>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-4 rounded-lg bg-slate-50 dark:bg-background-dark/50 border border-slate-200 dark:border-border-dark">
                      <p className="text-xs text-slate-500 uppercase font-bold mb-1">Min Length</p>
                      <p className="text-xl font-bold text-slate-900 dark:text-white">12 Characters</p>
                    </div>
                    <div className="p-4 rounded-lg bg-slate-50 dark:bg-background-dark/50 border border-slate-200 dark:border-border-dark">
                      <p className="text-xs text-slate-500 uppercase font-bold mb-1">MFA Enforcement</p>
                      <p className="text-xl font-bold text-emerald-500 italic">Enabled</p>
                    </div>
                    <div className="p-4 rounded-lg bg-slate-50 dark:bg-background-dark/50 border border-slate-200 dark:border-border-dark">
                      <p className="text-xs text-slate-500 uppercase font-bold mb-1">Session Timeout</p>
                      <p className="text-xl font-bold text-slate-900 dark:text-white">30 Minutes</p>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default SystemSettings;
