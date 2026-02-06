import React from 'react';
import AdminLayout from '../../layouts/AdminLayout';

const Dashboard = () => {
  return (
    <AdminLayout>
      <div className="p-8 space-y-8">
        {/* KPI Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-card-dark border border-slate-200 dark:border-border-dark p-6 rounded-xl shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Total Revenue</span>
              <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-lg">
                <span className="material-symbols-outlined text-[20px]">payments</span>
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">$4,250,800</h3>
              <span className="text-emerald-500 text-xs font-bold">+12.5%</span>
            </div>
            <p className="text-xs text-slate-400 mt-1">Global platform earnings (MTD)</p>
          </div>
          <div className="bg-white dark:bg-card-dark border border-slate-200 dark:border-border-dark p-6 rounded-xl shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Total Companies</span>
              <div className="p-2 bg-blue-500/10 text-blue-500 rounded-lg">
                <span className="material-symbols-outlined text-[20px]">apartment</span>
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">1,240</h3>
              <span className="text-emerald-500 text-xs font-bold">+5.2%</span>
            </div>
            <p className="text-xs text-slate-400 mt-1">Onboarded property managers</p>
          </div>
          <div className="bg-white dark:bg-card-dark border border-slate-200 dark:border-border-dark p-6 rounded-xl shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Active Subs</span>
              <div className="p-2 bg-purple-500/10 text-purple-500 rounded-lg">
                <span className="material-symbols-outlined text-[20px]">repeat</span>
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">982</h3>
              <span className="text-emerald-500 text-xs font-bold">+3.1%</span>
            </div>
            <p className="text-xs text-slate-400 mt-1">Premium & Enterprise tiers</p>
          </div>
          <div className="bg-white dark:bg-card-dark border border-slate-200 dark:border-border-dark p-6 rounded-xl shadow-sm border-l-4 border-l-emerald-500">
            <div className="flex justify-between items-start mb-4">
              <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Platform Health</span>
              <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-lg animate-pulse">
                <span className="material-symbols-outlined text-[20px]">dns</span>
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">99.9%</h3>
              <span className="text-emerald-500 text-xs font-bold">Stable</span>
            </div>
            <p className="text-xs text-slate-400 mt-1">All systems operational</p>
          </div>
        </div>
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Chart Section */}
          <div className="xl:col-span-2 bg-white dark:bg-card-dark border border-slate-200 dark:border-border-dark rounded-xl p-6">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Subscription Revenue</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">Monthly breakdown of platform income</p>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 text-xs font-medium bg-slate-100 dark:bg-border-dark rounded-md">6 Months</button>
                <button className="px-3 py-1.5 text-xs font-medium bg-primary text-white rounded-md shadow-lg shadow-primary/20">1 Year</button>
              </div>
            </div>
            <div className="h-64 relative flex flex-col justify-end">
              {/* SVG Chart Placeholder */}
              <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 800 240">
                <defs>
                  <linearGradient id="chartGradient" x1="0%" x2="0%" y1="0%" y2="100%">
                    <stop offset="0%" stopColor="#1152d4" stopOpacity="0.3"></stop>
                    <stop offset="100%" stopColor="#1152d4" stopOpacity="0"></stop>
                  </linearGradient>
                </defs>
                <path d="M0,200 L50,180 L100,190 L150,120 L200,130 L250,90 L300,100 L350,60 L400,75 L450,40 L500,55 L550,20 L600,30 L650,15 L700,20 L750,10 L800,15 L800,240 L0,240 Z" fill="url(#chartGradient)"></path>
                <path d="M0,200 L50,180 L100,190 L150,120 L200,130 L250,90 L300,100 L350,60 L400,75 L450,40 L500,55 L550,20 L600,30 L650,15 L700,20 L750,10 L800,15" fill="none" stroke="#1152d4" strokeLinecap="round" strokeWidth="3"></path>
              </svg>
              <div className="flex justify-between mt-4 border-t border-slate-200 dark:border-border-dark pt-4 px-2">
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Jan</span>
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Mar</span>
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">May</span>
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Jul</span>
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Sep</span>
                <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Nov</span>
              </div>
            </div>
          </div>
          {/* Side Module: Quick Logs */}
          <div className="bg-white dark:bg-card-dark border border-slate-200 dark:border-border-dark rounded-xl p-6 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Logs</h3>
              <button className="text-primary text-xs font-semibold hover:underline">View All</button>
            </div>
            <div className="flex-1 space-y-4">
              <div className="flex gap-4 p-3 rounded-lg bg-slate-50 dark:bg-background-dark border border-slate-100 dark:border-border-dark">
                <div className="shrink-0 size-2 mt-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]"></div>
                <div>
                  <p className="text-xs font-medium text-slate-900 dark:text-slate-200">New Tenant Registered</p>
                  <p className="text-[10px] text-slate-500">Skyline Rentals (ID: 9942) joined platform.</p>
                  <p className="text-[10px] text-slate-400 mt-1 uppercase">2 mins ago</p>
                </div>
              </div>
              <div className="flex gap-4 p-3 rounded-lg bg-slate-50 dark:bg-background-dark border border-slate-100 dark:border-border-dark">
                <div className="shrink-0 size-2 mt-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                <div>
                  <p className="text-xs font-medium text-slate-900 dark:text-slate-200">Payment Processed</p>
                  <p className="text-[10px] text-slate-500">Subscription renewal for 'Global Properties' successful.</p>
                  <p className="text-[10px] text-slate-400 mt-1 uppercase">14 mins ago</p>
                </div>
              </div>
              <div className="flex gap-4 p-3 rounded-lg bg-slate-50 dark:bg-background-dark border border-slate-100 dark:border-border-dark">
                <div className="shrink-0 size-2 mt-1.5 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]"></div>
                <div>
                  <p className="text-xs font-medium text-slate-900 dark:text-slate-200">Server Warning</p>
                  <p className="text-[10px] text-slate-500">API Latency spiked to 250ms in US-East region.</p>
                  <p className="text-[10px] text-slate-400 mt-1 uppercase">45 mins ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;
