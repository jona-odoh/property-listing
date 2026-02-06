import React from 'react';
import AdminLayout from '../../layouts/AdminLayout';

const AuditLog = () => {
  return (
    <AdminLayout>
      <div className="px-6 py-8">
        {/* Header Actions */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="space-y-1">
            <nav className="flex items-center text-xs font-medium text-slate-400 mb-2 space-x-2">
              <a href="#" className="hover:text-primary">Reports</a>
              <span className="material-symbols-outlined !text-xs">chevron_right</span>
              <span className="text-slate-600 dark:text-slate-300">Activity Audit Log</span>
            </nav>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Activity Audit Log</h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-2xl text-sm leading-relaxed">
              A comprehensive, immutable chronological record of all staff activities, system configuration changes, and sensitive data access for compliance monitoring.
            </p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-card-dark border border-slate-200 dark:border-border-dark rounded-lg text-slate-700 dark:text-slate-200 text-sm font-bold shadow-sm hover:bg-slate-50 dark:hover:bg-background-dark transition-all">
              <span className="material-symbols-outlined">filter_list</span>
              Advanced Filters
            </button>
            <button className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-lg text-sm font-bold shadow-lg shadow-primary/20 hover:bg-blue-700 transition-all">
              <span className="material-symbols-outlined !text-white">download</span>
              Export Report
            </button>
          </div>
        </div>
        {/* Filter Bar */}
        <div className="bg-white dark:bg-card-dark rounded-xl shadow-sm border border-slate-200 dark:border-border-dark p-4 mb-6">
          <div className="flex flex-wrap items-center gap-4">
            {/* Search */}
            <div className="flex-grow min-w-[300px] relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
              <input className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-background-dark border-none rounded-lg focus:ring-2 focus:ring-primary/50 text-sm dark:text-white placeholder:text-slate-400 transition-all" placeholder="Search by user, action, or entity..." type="text" />
            </div>
            {/* Filter Dropdowns */}
            <div className="flex items-center gap-3 flex-wrap sm:flex-nowrap">
              <div className="relative group">
                <button className="flex items-center gap-2 px-3 py-2.5 bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark rounded-lg text-sm font-medium hover:border-primary transition-all">
                  <span className="text-slate-500 dark:text-slate-400">User:</span>
                  <span className="dark:text-white">All Staff</span>
                  <span className="material-symbols-outlined !text-slate-400">expand_more</span>
                </button>
              </div>
              <div className="relative group">
                <button className="flex items-center gap-2 px-3 py-2.5 bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark rounded-lg text-sm font-medium hover:border-primary transition-all">
                  <span className="text-slate-500 dark:text-slate-400">Action:</span>
                  <span className="dark:text-white">All Actions</span>
                  <span className="material-symbols-outlined !text-slate-400">expand_more</span>
                </button>
              </div>
              <div className="relative group">
                <button className="flex items-center gap-2 px-3 py-2.5 bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-border-dark rounded-lg text-sm font-medium hover:border-primary transition-all">
                  <span className="text-slate-500 dark:text-slate-400">Date Range:</span>
                  <span className="dark:text-white">Last 30 Days</span>
                  <span className="material-symbols-outlined !text-slate-400">calendar_today</span>
                </button>
              </div>
              <button className="p-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                <span className="material-symbols-outlined">refresh</span>
              </button>
            </div>
          </div>
        </div>
        {/* Audit Table */}
        <div className="bg-white dark:bg-card-dark rounded-xl shadow-sm border border-slate-200 dark:border-border-dark overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-background-dark/50 border-b border-slate-200 dark:border-border-dark">
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider w-[20%]">Timestamp</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider w-[20%]">User</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider w-[15%]">Action</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider w-[20%]">Entity</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider w-[25%]">Changes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-border-dark">
                {/* Row 1 */}
                <tr className="hover:bg-slate-50/50 dark:hover:bg-background-dark/30 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">Oct 24, 2023</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">10:45:12 AM</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <img alt="Sarah Jenkins" className="h-8 w-8 rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlP7NXd6RAkDfDP1iQ6n9p5DpP_1BCe4H1A10RLCa2lo1whwvSgbiG7PLV3YNrxHfwGBM5FwSPo092BGLR2WIH0yaHHQiZJp0AgLa1wrYtCYkkWZlKLA8DF8NPgLqVtTDYNcLhjQKu-_AdBIPRgU1JttydkA2qQygrKysH2Nrs0v6mXgbK7p-m1v19tw7efw11UL79HhsPhOl7Wdh5paU5lvrraK1DqifeHhLmidllMdCSzH46ZF1p6teIIza_DyUwXTFhr2wSIPY" />
                      <div>
                        <p className="text-sm font-medium text-slate-900 dark:text-white">Sarah Jenkins</p>
                        <p className="text-[11px] text-slate-500">Property Manager</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-bold bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 uppercase tracking-wide">
                      Updated Lease
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-slate-700 dark:text-slate-300">Unit 4B - Oakwood</p>
                    <p className="text-[10px] text-slate-400 uppercase">ID: LEASE-8942</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-slate-400">Rent:</span>
                      <span className="text-slate-500 line-through">$2,000</span>
                      <span className="material-symbols-outlined !text-xs text-slate-400">arrow_forward</span>
                      <span className="font-semibold text-primary">$2,100</span>
                    </div>
                  </td>
                </tr>
                {/* Row 2 */}
                <tr className="hover:bg-slate-50/50 dark:hover:bg-background-dark/30 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">Oct 24, 2023</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">09:12:05 AM</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <img alt="Marcus Chen" className="h-8 w-8 rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDagnsS7SfXZSK6-CLt7-cjRr2EYKcK57NrccHQ6MrcCvnI3bl-6gmNAIb-qYt3niYmY-FT_bm2GQmcgYmEasxSQiNbz5dhO-7us-XLVCXik_tOaEed6cn9nQ2gpqzlCH0RS69tRY2-DfM6a-bftwQUgHiIm1KXjksMW4z0q6M15qDuI2WJPUIGEAP8e3hC1V-ux85VXFRhgylk6VjCG7q4Vt9FEZCFDp8MyJZI8rW9rF5_5w1jKYcmwzbx4lbRly5R7UzBvgkBNOk" />
                      <div>
                        <p className="text-sm font-medium text-slate-900 dark:text-white">Marcus Chen</p>
                        <p className="text-[11px] text-slate-500">System Admin</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-bold bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 uppercase tracking-wide">
                      Deleted Property
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-slate-700 dark:text-slate-300">Old Warehouse Annex</p>
                    <p className="text-[10px] text-slate-400 uppercase">ID: PROP-0021</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs italic text-slate-400">Record permanently removed</span>
                  </td>
                </tr>
                {/* Row 3 */}
                <tr className="hover:bg-slate-50/50 dark:hover:bg-background-dark/30 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">Oct 23, 2023</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">04:30:44 PM</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <img alt="Elena Rodriguez" className="h-8 w-8 rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6jr0KmLL5uH4MzL0FWQ_wUbvLQ-uYoEjpC-tIy3u01yX7FPCEMlzzG9Yc0lLvit05724EmX0L6LEZAws653KW5QQCnDbD7K6BHv1UIDh4ls3oNN057yNSyQnZXZtsAbxlTlHf8BWI90U9yaA-wor2HpXWvc__Bf3gQMAOluMwlpSym1CbF8e5cKhhMw0dB0YMFBegEqlTW2rEbPhYcdkyC0_8AH1vo10lQXhLt4-2Ptz6jgTjuRWm2VTo4jQgekVNOMPUwoGZH_A" />
                      <div>
                        <p className="text-sm font-medium text-slate-900 dark:text-white">Elena Rodriguez</p>
                        <p className="text-[11px] text-slate-500">Finance Lead</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-bold bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 uppercase tracking-wide">
                      Created Invoice
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-slate-700 dark:text-slate-300">Unit 12A - Pine St</p>
                    <p className="text-[10px] text-slate-400 uppercase">ID: INV-45102</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-slate-400">Amount:</span>
                      <span className="font-semibold text-slate-700 dark:text-slate-200">$1,350.00</span>
                    </div>
                  </td>
                </tr>
                {/* Row 4 */}
                <tr className="hover:bg-slate-50/50 dark:hover:bg-background-dark/30 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">Oct 23, 2023</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">02:15:19 PM</p>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">JM</div>
                      <div>
                        <p className="text-sm font-medium text-slate-900 dark:text-white">James Miller</p>
                        <p className="text-[11px] text-slate-500">Leasing Agent</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-bold bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 uppercase tracking-wide">
                      Added Tenant
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-slate-700 dark:text-slate-300">Unit 2C - Maple View</p>
                    <p className="text-[10px] text-slate-400 uppercase">ID: TNT-9012</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300">Michael S. (New Profile)</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          {/* Table Footer / Pagination */}
          <div className="px-6 py-4 border-t border-slate-200 dark:border-border-dark bg-slate-50 dark:bg-background-dark/50 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              Showing <span className="font-bold text-slate-700 dark:text-slate-200">1</span> to <span className="font-bold text-slate-700 dark:text-slate-200">50</span> of <span className="font-bold text-slate-700 dark:text-slate-200">1,248</span> activities
            </p>
            <div className="flex items-center gap-2">
              <button className="p-2 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-400 hover:bg-white dark:hover:bg-slate-700 transition-all disabled:opacity-50" disabled>
                <span className="material-symbols-outlined">first_page</span>
              </button>
              <button className="p-2 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-400 hover:bg-white dark:hover:bg-slate-700 transition-all disabled:opacity-50" disabled>
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <div className="flex items-center gap-1">
                <button className="h-9 w-9 flex items-center justify-center rounded-lg bg-primary text-white font-bold text-sm">1</button>
                <button className="h-9 w-9 flex items-center justify-center rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-sm transition-all font-medium text-slate-600 dark:text-slate-300">2</button>
                <button className="h-9 w-9 flex items-center justify-center rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-sm transition-all font-medium text-slate-600 dark:text-slate-300">3</button>
                <span className="px-2 text-slate-400">...</span>
                <button className="h-9 w-9 flex items-center justify-center rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-sm transition-all font-medium text-slate-600 dark:text-slate-300">25</button>
              </div>
              <button className="p-2 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 transition-all">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
              <button className="p-2 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 transition-all">
                <span className="material-symbols-outlined">last_page</span>
              </button>
            </div>
          </div>
        </div>
        {/* Summary Stats Footer */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-card-dark p-4 rounded-xl border border-slate-200 dark:border-border-dark shadow-sm">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Critical Actions</p>
            <div className="flex items-end justify-between">
              <p className="text-2xl font-black text-rose-600">12</p>
              <span className="text-[10px] text-rose-500 bg-rose-50 dark:bg-rose-900/20 px-1.5 py-0.5 rounded font-bold">+2 today</span>
            </div>
          </div>
          <div className="bg-white dark:bg-card-dark p-4 rounded-xl border border-slate-200 dark:border-border-dark shadow-sm">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Active Staff</p>
            <div className="flex items-end justify-between">
              <p className="text-2xl font-black text-slate-900 dark:text-white">08</p>
              <span className="text-[10px] text-slate-400 font-medium">Out of 12 total</span>
            </div>
          </div>
          <div className="bg-white dark:bg-card-dark p-4 rounded-xl border border-slate-200 dark:border-border-dark shadow-sm">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Lease Changes</p>
            <div className="flex items-end justify-between">
              <p className="text-2xl font-black text-slate-900 dark:text-white">45</p>
              <span className="text-[10px] text-emerald-500 font-bold">This month</span>
            </div>
          </div>
          <div className="bg-white dark:bg-card-dark p-4 rounded-xl border border-slate-200 dark:border-border-dark shadow-sm">
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">System Uptime</p>
            <div className="flex items-end justify-between">
              <p className="text-2xl font-black text-emerald-600">99.9%</p>
              <span className="text-[10px] text-slate-400 font-medium">Real-time status</span>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AuditLog;
