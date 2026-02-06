import React from 'react';
import AdminLayout from '../../layouts/AdminLayout';

const Companies = () => {
  return (
    <AdminLayout>
      <div className="flex-1 overflow-y-auto p-8 space-y-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-card-dark p-6 rounded-xl border border-slate-200 dark:border-border-dark shadow-sm">
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Total Companies</p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-bold tracking-tight">1,240</span>
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-1.5 py-0.5 rounded">+5.2%</span>
            </div>
          </div>
          <div className="bg-white dark:bg-card-dark p-6 rounded-xl border border-slate-200 dark:border-border-dark shadow-sm">
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Active Subscriptions</p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-bold tracking-tight">892</span>
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-1.5 py-0.5 rounded">+3.1%</span>
            </div>
          </div>
          <div className="bg-white dark:bg-card-dark p-6 rounded-xl border border-slate-200 dark:border-border-dark shadow-sm">
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Trial Users</p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-bold tracking-tight">210</span>
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-1.5 py-0.5 rounded">+12.4%</span>
            </div>
          </div>
          <div className="bg-white dark:bg-card-dark p-6 rounded-xl border border-slate-200 dark:border-border-dark shadow-sm">
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Suspended</p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-bold tracking-tight">14</span>
              <span className="text-xs font-semibold text-rose-600 bg-rose-50 dark:bg-rose-900/20 px-1.5 py-0.5 rounded">-2.1%</span>
            </div>
          </div>
        </div>
        {/* Table Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white dark:bg-card-dark p-4 rounded-xl border border-slate-200 dark:border-border-dark">
          <div className="flex flex-1 items-center gap-3">
            <div className="relative flex-1 max-w-md">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
              <input className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-background-dark border-none rounded-lg focus:ring-2 focus:ring-primary/20 text-sm" placeholder="Search by company name, owner, or email..." type="text" />
            </div>
            <div className="flex items-center gap-2">
              <select className="bg-slate-50 dark:bg-background-dark border-none rounded-lg text-sm font-medium focus:ring-2 focus:ring-primary/20 cursor-pointer">
                <option>All Plans</option>
                <option>Basic</option>
                <option>Pro</option>
                <option>Enterprise</option>
              </select>
              <select className="bg-slate-50 dark:bg-background-dark border-none rounded-lg text-sm font-medium focus:ring-2 focus:ring-primary/20 cursor-pointer">
                <option>All Statuses</option>
                <option>Active</option>
                <option>Trialing</option>
                <option>Suspended</option>
              </select>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="hidden md:flex items-center gap-2 px-4 py-2 text-slate-700 dark:text-slate-300 font-semibold text-sm hover:bg-slate-100 dark:hover:bg-background-dark rounded-lg transition-colors border border-slate-200 dark:border-border-dark">
              <span className="material-symbols-outlined">file_download</span>
              Export
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white font-semibold text-sm rounded-lg hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined">add_circle</span>
              New Company
            </button>
          </div>
        </div>
        {/* Companies Table */}
        <div className="bg-white dark:bg-card-dark rounded-xl border border-slate-200 dark:border-border-dark overflow-hidden shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-background-dark/50 border-b border-slate-200 dark:border-border-dark">
                <th className="p-4 w-10">
                  <input className="rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary/20" type="checkbox" />
                </th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Company Name</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Primary Owner</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Plan Type</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Join Date</th>
                <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-border-dark">
              {/* Row 1 */}
              <tr className="hover:bg-slate-50/50 dark:hover:bg-background-dark/30 transition-colors group">
                <td className="p-4">
                  <input className="rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary/20" type="checkbox" />
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="size-8 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs">SV</div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">Skyline Ventures</p>
                      <p className="text-xs text-slate-500">skyline-ventures.leaseflow.io</p>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <p className="text-sm font-medium">Jordan Smith</p>
                  <p className="text-xs text-slate-500">jordan@skylineventures.com</p>
                </td>
                <td className="p-4">
                  <span className="px-2 py-1 rounded text-[11px] font-bold uppercase tracking-wide bg-primary/10 text-primary">Enterprise</span>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-500">
                    <span className="size-2 rounded-full bg-emerald-600"></span>
                    <span className="text-sm font-medium">Active</span>
                  </div>
                </td>
                <td className="p-4 text-sm text-slate-600 dark:text-slate-400">Oct 12, 2023</td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="px-3 py-1.5 text-xs font-bold text-primary hover:bg-primary/10 rounded-lg transition-colors flex items-center gap-1">
                      <span className="material-symbols-outlined !text-[16px]">login</span>
                      Impersonate
                    </button>
                    <button className="p-1.5 text-slate-400 hover:text-slate-900 dark:hover:text-white">
                      <span className="material-symbols-outlined">more_vert</span>
                    </button>
                  </div>
                </td>
              </tr>
              {/* Row 2 */}
              <tr className="hover:bg-slate-50/50 dark:hover:bg-background-dark/30 transition-colors group">
                <td className="p-4">
                  <input defaultChecked className="rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary/20" type="checkbox" />
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="size-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-xs">OL</div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">Oak Leaf Properties</p>
                      <p className="text-xs text-slate-500">oakleaf.leaseflow.io</p>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <p className="text-sm font-medium">Sarah Jenkins</p>
                  <p className="text-xs text-slate-500">sarah.j@oakleaf.com</p>
                </td>
                <td className="p-4">
                  <span className="px-2 py-1 rounded text-[11px] font-bold uppercase tracking-wide bg-slate-100 dark:bg-background-dark text-slate-600 dark:text-slate-400">Pro</span>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-1.5 text-amber-600 dark:text-amber-500">
                    <span className="size-2 rounded-full bg-amber-600"></span>
                    <span className="text-sm font-medium">Trialing</span>
                  </div>
                </td>
                <td className="p-4 text-sm text-slate-600 dark:text-slate-400">Jan 05, 2024</td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="px-3 py-1.5 text-xs font-bold text-primary hover:bg-primary/10 rounded-lg transition-colors flex items-center gap-1">
                      <span className="material-symbols-outlined !text-[16px]">login</span>
                      Impersonate
                    </button>
                    <button className="p-1.5 text-slate-400 hover:text-slate-900 dark:hover:text-white">
                      <span className="material-symbols-outlined">more_vert</span>
                    </button>
                  </div>
                </td>
              </tr>
              {/* Row 3 */}
              <tr className="hover:bg-slate-50/50 dark:hover:bg-background-dark/30 transition-colors group">
                <td className="p-4">
                  <input className="rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary/20" type="checkbox" />
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="size-8 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center font-bold text-xs">UH</div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">Urban Housing Co.</p>
                      <p className="text-xs text-slate-500">urbanhousing.leaseflow.io</p>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <p className="text-sm font-medium">Marcus Chen</p>
                  <p className="text-xs text-slate-500">m.chen@urban-h.io</p>
                </td>
                <td className="p-4">
                  <span className="px-2 py-1 rounded text-[11px] font-bold uppercase tracking-wide bg-slate-100 dark:bg-background-dark text-slate-600 dark:text-slate-400">Basic</span>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-1.5 text-rose-600 dark:text-rose-500">
                    <span className="size-2 rounded-full bg-rose-600"></span>
                    <span className="text-sm font-medium">Suspended</span>
                  </div>
                </td>
                <td className="p-4 text-sm text-slate-600 dark:text-slate-400">Sep 28, 2022</td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="px-3 py-1.5 text-xs font-bold text-primary hover:bg-primary/10 rounded-lg transition-colors flex items-center gap-1">
                      <span className="material-symbols-outlined !text-[16px]">login</span>
                      Impersonate
                    </button>
                    <button className="p-1.5 text-slate-400 hover:text-slate-900 dark:hover:text-white">
                      <span className="material-symbols-outlined">more_vert</span>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
          {/* Pagination */}
          <div className="flex items-center justify-between px-6 py-4 bg-slate-50 dark:bg-background-dark/50 border-t border-slate-200 dark:border-border-dark">
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Showing 1 to 3 of 1,240 companies</p>
            <div className="flex items-center gap-1">
              <button className="size-8 flex items-center justify-center rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 disabled:opacity-50" disabled>
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button className="size-8 flex items-center justify-center rounded-lg bg-primary text-white text-xs font-bold">1</button>
              <button className="size-8 flex items-center justify-center rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 text-xs font-bold">2</button>
              <button className="size-8 flex items-center justify-center rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 text-xs font-bold">3</button>
              <span className="px-1 text-slate-400">...</span>
              <button className="size-8 flex items-center justify-center rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 text-xs font-bold">248</button>
              <button className="size-8 flex items-center justify-center rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 transition-colors">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Companies;
