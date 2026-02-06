import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const AdminLayout = ({ children }) => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display">
      {/* Sidebar */}
      <aside className="w-64 bg-sidebar-dark border-r border-border-dark flex flex-col shrink-0">
        <div className="p-6 flex items-center gap-3">
          <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white">
            <span className="material-symbols-outlined text-xl">domain</span>
          </div>
          <h2 className="text-white text-lg font-bold tracking-tight">PropSaaS Admin</h2>
        </div>
        <nav className="flex-1 px-4 space-y-1">
          <Link
            to="/admin"
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isActive('/admin') ? 'bg-primary/20 text-primary border border-primary/30' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
          >
            <span className="material-symbols-outlined text-[20px]">dashboard</span>
            <p className="text-sm font-medium">Overview</p>
          </Link>
          <Link
            to="/admin/companies"
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isActive('/admin/companies') ? 'bg-primary/20 text-primary border border-primary/30' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
          >
            <span className="material-symbols-outlined text-[20px]">corporate_fare</span>
            <p className="text-sm font-medium">Company Management</p>
          </Link>
          <Link
            to="/admin/plans"
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isActive('/admin/plans') ? 'bg-primary/20 text-primary border border-primary/30' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
          >
            <span className="material-symbols-outlined text-[20px]">credit_card</span>
            <p className="text-sm font-medium">Subscription Plans</p>
          </Link>
          <Link
            to="/admin/audit-log"
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isActive('/admin/audit-log') ? 'bg-primary/20 text-primary border border-primary/30' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
          >
            <span className="material-symbols-outlined text-[20px]">history</span>
            <p className="text-sm font-medium">Audit Logs</p>
          </Link>
          <Link
            to="/admin/system"
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${isActive('/admin/system') ? 'bg-primary/20 text-primary border border-primary/30' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
          >
            <span className="material-symbols-outlined text-[20px]">settings</span>
            <p className="text-sm font-medium">System Settings</p>
          </Link>
        </nav>
        <div className="p-4 mt-auto border-t border-border-dark">
          <div className="flex items-center gap-3 p-2">
            <div className="size-9 rounded-full bg-slate-700 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDM0lpUs1Opa9LRyWDdQ0sihyKDO92R0QG7Q7BspqPx_qZXUv7RLZiUbstbTdfotdXOxrAZeGKZfmX2xnvIp6Y4zXpepYfXtMKPGSs6H2XcnpcJbcanF3oIieOJ_999u63-Tpiqm0Ud_IV5A3uVnZJl7pVa0o_k5IDd3y7AutztPK34Tv5JqS5tPCV1zau2I5hVL9Ent-LJITk365tTXKGIgftqToFaLpMPGtRO8nUkHxL_ZWXbpWyxbT-mw19_lO0N6ZonublI9mM')" }}></div>
            <div className="overflow-hidden">
              <p className="text-xs font-semibold text-white truncate">Alexander Wright</p>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider">Super Admin</p>
            </div>
          </div>
          <Link to="/login" className="flex items-center gap-3 px-3 py-2 mt-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer">
            <span className="material-symbols-outlined text-[20px]">logout</span>
            <p className="text-sm font-medium">Sign Out</p>
          </Link>
        </div>
      </aside>
      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white dark:bg-background-dark/50 border-b border-slate-200 dark:border-border-dark flex items-center justify-between px-8 sticky top-0 z-10 backdrop-blur-md">
          <div className="max-w-md w-full relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]">search</span>
            <input className="w-full bg-slate-100 dark:bg-card-dark border-none rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary/50 text-slate-900 dark:text-white placeholder:text-slate-500" placeholder="Search companies, plans, or logs..." type="text" />
          </div>
          <div className="flex items-center gap-4">
            <button className="size-10 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-card-dark text-slate-600 dark:text-slate-400 hover:text-primary transition-colors">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            {/* Theme Toggle Placeholder (will implement logic later) */}
            <button className="size-10 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-card-dark text-slate-600 dark:text-slate-400 hover:text-primary transition-colors" onClick={() => document.documentElement.classList.toggle('dark')}>
              <span className="material-symbols-outlined">dark_mode</span>
            </button>
          </div>
        </header>
        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto">
            {children}
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
