import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const ManagerLayout = ({ children }) => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <div className="flex min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col fixed h-full shrink-0 z-20">
        <div className="p-6 flex items-center gap-3">
          <div className="size-10 bg-primary rounded-lg flex items-center justify-center text-white">
            <span className="material-symbols-outlined">domain</span>
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight tracking-tight">PropManage</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">Admin Portal</p>
          </div>
        </div>
        <nav className="flex-1 px-4 space-y-1 mt-4">
          <Link
            to="/manager"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive('/manager') ? 'bg-primary/10 text-primary font-semibold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
          >
            <span className="material-symbols-outlined text-[22px]">dashboard</span>
            <span className="text-sm font-semibold">Dashboard</span>
          </Link>
          <Link
            to="/manager/properties"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive('/manager/properties') ? 'bg-primary/10 text-primary font-semibold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
          >
            <span className="material-symbols-outlined text-[22px]">home_work</span>
            <span className="text-sm font-semibold">Properties</span>
          </Link>
          <Link
            to="/manager/tenants"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive('/manager/tenants') ? 'bg-primary/10 text-primary font-semibold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
          >
            <span className="material-symbols-outlined text-[22px]">group</span>
            <span className="text-sm font-semibold">Tenants</span>
          </Link>
          <Link
            to="/manager/leases"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive('/manager/leases') ? 'bg-primary/10 text-primary font-semibold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
          >
            <span className="material-symbols-outlined text-[22px]">description</span>
            <span className="text-sm font-semibold">Leases</span>
          </Link>
          <Link
            to="/manager/maintenance"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive('/manager/maintenance') ? 'bg-primary/10 text-primary font-semibold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
          >
            <span className="material-symbols-outlined text-[22px]">build</span>
            <span className="text-sm font-semibold">Maintenance</span>
          </Link>
          <Link
            to="/manager/financials"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive('/manager/financials') ? 'bg-primary/10 text-primary font-semibold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
          >
            <span className="material-symbols-outlined text-[22px]">payments</span>
            <span className="text-sm font-semibold">Financials</span>
          </Link>
          <Link
            to="/manager/reports"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive('/manager/reports') ? 'bg-primary/10 text-primary font-semibold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
          >
            <span className="material-symbols-outlined text-[22px]">bar_chart</span>
            <span className="text-sm font-semibold">Reports</span>
          </Link>
        </nav>
        <div className="p-4 mt-auto">
          <div className="bg-primary/5 dark:bg-primary/10 rounded-xl p-4 border border-primary/10">
            <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Professional Plan</p>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] text-slate-500">24 of 50 properties</span>
              <span className="text-[10px] font-bold">48%</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
              <div className="bg-primary h-full rounded-full" style={{ width: '48%' }}></div>
            </div>
            <button className="w-full mt-4 py-2 px-3 text-xs font-bold bg-primary text-white rounded-lg hover:bg-blue-700 transition-colors">
                Upgrade Plan
            </button>
          </div>
        </div>
      </aside>
      {/* Main Content Area */}
      <main className="flex-1 ml-64 p-8 overflow-y-auto">
        {/* Header */}
        <header className="flex items-center justify-between mb-8 sticky top-0 bg-background-light dark:bg-background-dark z-10 pt-2 pb-4">
          <div className="flex items-center gap-4 flex-1">
            <h2 className="text-2xl font-bold">Manager Portal</h2>
            <div className="relative w-full max-w-md ml-4">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
              <input className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-transparent outline-none" placeholder="Search properties, tenants, or leases..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:bg-white dark:hover:bg-slate-800 rounded-lg border border-transparent hover:border-slate-200 dark:hover:border-slate-700 relative">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
            </button>
            <button
              className="p-2 text-slate-500 hover:bg-white dark:hover:bg-slate-800 rounded-lg border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
              onClick={() => document.documentElement.classList.toggle('dark')}
            >
              <span className="material-symbols-outlined">dark_mode</span>
            </button>
            <div className="h-8 w-[1px] bg-slate-200 dark:bg-slate-800 mx-2"></div>
            <div className="flex items-center gap-3 pl-2 cursor-pointer">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold leading-tight">Alex Rivera</p>
                <p className="text-[11px] text-slate-500 font-medium">Head Manager</p>
              </div>
              <img className="size-10 rounded-full border border-slate-200 dark:border-slate-800 bg-slate-100" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsUBmXM4-iX9rf8wg0J2uqDmyMa8vYxMG486HjFdQWkUIwE7gRVrNGgYNFZtjKKS8KSjQl7X814NHV7JCjTMgMOi9607J28RF_f8UcaknxzYbK4Pw5G-9RLyj9VFcgIerLZv8avRDImzNDXWuRCshBRaSSsaFaisSmAKsGWhnZgbGqz4v0BMfDfy9sFyrTVqcMgxpZJAj6Vu95gMVv4FbigB4RV0jdSo1nLBlg3gm07j3Io7Fj-z6VlB7jfmkceW8kgW5SazZGBho" />
            </div>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
};

export default ManagerLayout;
