import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const TenantLayout = ({ children }) => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <div className="flex min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display">
      <aside className="w-64 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col fixed h-full shrink-0 z-20">
        <div className="p-6 flex items-center gap-3">
          <div className="size-10 bg-primary rounded-lg flex items-center justify-center text-white">
            <span className="material-symbols-outlined">home</span>
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight tracking-tight">PropManage</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">Tenant Portal</p>
          </div>
        </div>
        <nav className="flex-1 px-4 space-y-1 mt-4">
          <Link
            to="/tenant"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive('/tenant') ? 'bg-primary/10 text-primary font-semibold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
          >
            <span className="material-symbols-outlined text-[22px]">dashboard</span>
            <span className="text-sm font-semibold">Home Dashboard</span>
          </Link>
          <Link
            to="/tenant/payments"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive('/tenant/payments') ? 'bg-primary/10 text-primary font-semibold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
          >
            <span className="material-symbols-outlined text-[22px]">payments</span>
            <span className="text-sm font-semibold">Rent & Payments</span>
          </Link>
          <Link
            to="/tenant/maintenance"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive('/tenant/maintenance') ? 'bg-primary/10 text-primary font-semibold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
          >
            <span className="material-symbols-outlined text-[22px]">handyman</span>
            <span className="text-sm font-semibold">Maintenance</span>
          </Link>
          <Link
            to="/tenant/documents"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive('/tenant/documents') ? 'bg-primary/10 text-primary font-semibold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
          >
            <span className="material-symbols-outlined text-[22px]">folder_shared</span>
            <span className="text-sm font-semibold">My Documents</span>
          </Link>
          <Link
            to="/tenant/announcements"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive('/tenant/announcements') ? 'bg-primary/10 text-primary font-semibold' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
          >
            <span className="material-symbols-outlined text-[22px]">campaign</span>
            <span className="text-sm font-semibold">Announcements</span>
          </Link>
        </nav>
        <div className="p-4 mt-auto">
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-200 dark:border-slate-800">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Primary Residence</p>
            <p className="text-sm font-bold">Unit 4B - Oak Ridge</p>
            <p className="text-xs text-slate-500 mt-1">Lease ends: Oct 15, 2024</p>
          </div>
        </div>
      </aside>
      <main className="flex-1 ml-64 p-8 overflow-y-auto">
        <header className="flex items-center justify-between mb-8 sticky top-0 bg-background-light dark:bg-background-dark z-10 pt-2 pb-4">
          <div className="flex flex-col">
            <h2 className="text-2xl font-bold">Welcome Home, John</h2>
            <p className="text-sm text-slate-500 font-medium">Here's what's happening with your residence today.</p>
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
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold leading-tight">John Doe</p>
                <p className="text-[11px] text-slate-500 font-medium">Tenant #TR-9402</p>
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

export default TenantLayout;
