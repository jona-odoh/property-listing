import React from 'react';
import ManagerLayout from '../../layouts/ManagerLayout';

const LeaseDetail = () => {
  return (
    <ManagerLayout>
      {/* Breadcrumbs & Title Bar */}
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <nav className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
            <a className="hover:text-primary" href="#">Dashboard</a>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <a className="hover:text-primary" href="#">Leases</a>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span className="text-slate-900 dark:text-slate-100 font-semibold">Lease #L-99203</span>
          </nav>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Lease #L-99203</h1>
            <span className="inline-flex items-center rounded-full bg-emerald-100 dark:bg-emerald-900/30 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
              <span className="mr-1 h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
              Active
            </span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">123 property Lane, Apt 4B, San Francisco, CA</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button className="flex items-center gap-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 py-2 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
            <span className="material-symbols-outlined text-lg">edit</span>
            Edit Lease
          </button>
          <button className="flex items-center gap-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 py-2 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
            <span className="material-symbols-outlined text-lg">send</span>
            Send Reminder
          </button>
          <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-colors shadow-sm">
            <span className="material-symbols-outlined text-lg">autorenew</span>
            Renew Lease
          </button>
        </div>
      </div>
      {/* Dashboard Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="rounded-xl bg-white dark:bg-slate-900 p-5 shadow-sm border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 mb-2">
            <span className="material-symbols-outlined text-xl text-primary">payments</span>
            <span className="text-sm font-medium">Monthly Rent</span>
          </div>
          <p className="text-2xl font-bold">$2,400.00</p>
          <p className="text-xs text-slate-400 mt-1">Due on the 1st of each month</p>
        </div>
        <div className="rounded-xl bg-white dark:bg-slate-900 p-5 shadow-sm border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 mb-2">
            <span className="material-symbols-outlined text-xl text-primary">security</span>
            <span className="text-sm font-medium">Security Deposit</span>
          </div>
          <p className="text-2xl font-bold">$4,800.00</p>
          <p className="text-xs text-emerald-500 mt-1 flex items-center">
            <span className="material-symbols-outlined text-xs mr-1">check_circle</span>
            Fully Paid
          </p>
        </div>
        <div className="rounded-xl bg-white dark:bg-slate-900 p-5 shadow-sm border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 mb-2">
            <span className="material-symbols-outlined text-xl text-primary">calendar_today</span>
            <span className="text-sm font-medium">Lease Period</span>
          </div>
          <p className="text-lg font-bold leading-tight">Sep 01, 2023 - Aug 31, 2024</p>
          <p className="text-xs text-slate-400 mt-1">11 months remaining</p>
        </div>
        <div className="rounded-xl bg-white dark:bg-slate-900 p-5 shadow-sm border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400 mb-2">
            <span className="material-symbols-outlined text-xl text-primary">account_balance_wallet</span>
            <span className="text-sm font-medium">Total Balance</span>
          </div>
          <p className="text-2xl font-bold">$0.00</p>
          <p className="text-xs text-emerald-500 mt-1">Current on all payments</p>
        </div>
      </div>
      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left Column: Tenant & Documents */}
        <div className="xl:col-span-2 flex flex-col gap-6">
          {/* Tenant Information */}
          <section className="rounded-xl bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="border-b border-slate-200 dark:border-slate-800 px-6 py-4 flex items-center justify-between">
              <h3 className="font-bold text-slate-900 dark:text-white">Tenant Information</h3>
              <button className="text-xs font-semibold text-primary hover:underline">Add Secondary Tenant</button>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Primary Tenant Card */}
              <div className="flex items-start gap-4 rounded-lg border border-slate-200 dark:border-slate-800 p-4 bg-slate-50/50 dark:bg-slate-800/30">
                <div className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-lg">
                  JS
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-slate-900 dark:text-white truncate">Johnathan Smith</p>
                  <p className="text-sm text-slate-500 truncate mb-3">Primary Tenant</p>
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                      <span className="material-symbols-outlined text-base">mail</span>
                      john.smith@example.com
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                      <span className="material-symbols-outlined text-base">call</span>
                      (555) 123-4567
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <button className="p-1.5 text-slate-400 hover:text-primary transition-colors">
                    <span className="material-symbols-outlined">chat</span>
                  </button>
                </div>
              </div>
              {/* Secondary Tenant Card */}
              <div className="flex items-start gap-4 rounded-lg border border-slate-200 dark:border-slate-800 p-4 bg-slate-50/50 dark:bg-slate-800/30">
                <div className="h-12 w-12 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-lg">
                  AS
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-slate-900 dark:text-white truncate">Alice Smith</p>
                  <p className="text-sm text-slate-500 truncate mb-3">Co-signer / Tenant</p>
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                      <span className="material-symbols-outlined text-base">mail</span>
                      alice.s@example.com
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                      <span className="material-symbols-outlined text-base">call</span>
                      (555) 987-6543
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <button className="p-1.5 text-slate-400 hover:text-primary transition-colors">
                    <span className="material-symbols-outlined">chat</span>
                  </button>
                </div>
              </div>
            </div>
          </section>
          {/* Lease Documents Grid */}
          <section className="rounded-xl bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="border-b border-slate-200 dark:border-slate-800 px-6 py-4 flex items-center justify-between">
              <h3 className="font-bold text-slate-900 dark:text-white">Lease Documents</h3>
              <button className="flex items-center gap-1 rounded border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-xs font-semibold hover:bg-slate-50">
                <span className="material-symbols-outlined text-[14px]">upload</span>
                Upload
              </button>
            </div>
            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Doc Item */}
              <div className="group flex items-center gap-3 p-3 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-primary/50 transition-all cursor-pointer">
                <div className="h-10 w-10 flex-shrink-0 bg-red-50 text-red-600 rounded flex items-center justify-center">
                  <span className="material-symbols-outlined">picture_as_pdf</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">Signed_Lease.pdf</p>
                  <p className="text-[10px] text-slate-400 uppercase">2.4 MB • Sep 01</p>
                </div>
                <span className="material-symbols-outlined text-slate-300 group-hover:text-primary">download</span>
              </div>
              {/* Doc Item */}
              <div className="group flex items-center gap-3 p-3 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-primary/50 transition-all cursor-pointer">
                <div className="h-10 w-10 flex-shrink-0 bg-blue-50 text-blue-600 rounded flex items-center justify-center">
                  <span className="material-symbols-outlined">verified_user</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">Insurance_Policy.pdf</p>
                  <p className="text-[10px] text-slate-400 uppercase">1.1 MB • Sep 02</p>
                </div>
                <span className="material-symbols-outlined text-slate-300 group-hover:text-primary">download</span>
              </div>
              {/* Doc Item */}
              <div className="group flex items-center gap-3 p-3 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-primary/50 transition-all cursor-pointer">
                <div className="h-10 w-10 flex-shrink-0 bg-orange-50 text-orange-600 rounded flex items-center justify-center">
                  <span className="material-symbols-outlined">camera_alt</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">Move_In_Photos.zip</p>
                  <p className="text-[10px] text-slate-400 uppercase">45 MB • Sep 01</p>
                </div>
                <span className="material-symbols-outlined text-slate-300 group-hover:text-primary">download</span>
              </div>
            </div>
          </section>
        </div>
        {/* Right Column: Payment Timeline */}
        <div className="xl:col-span-1">
          <section className="rounded-xl bg-white dark:bg-slate-900 shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden h-full">
            <div className="border-b border-slate-200 dark:border-slate-800 px-6 py-4 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/30">
              <h3 className="font-bold text-slate-900 dark:text-white">Payment Timeline</h3>
              <span className="material-symbols-outlined text-slate-400">history</span>
            </div>
            <div className="p-6">
              <div className="relative space-y-6 before:absolute before:left-[11px] before:top-2 before:h-[calc(100%-12px)] before:w-[2px] before:bg-slate-100 dark:before:bg-slate-800">
                {/* Payment Item: Upcoming */}
                <div className="relative pl-8">
                  <div className="absolute left-0 top-1.5 h-[24px] w-[24px] rounded-full border-4 border-white dark:border-slate-900 bg-primary ring-1 ring-primary/30 z-10 flex items-center justify-center">
                    <span className="h-2 w-2 rounded-full bg-white animate-pulse"></span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-slate-900 dark:text-white">November Rent</p>
                    <span className="text-xs font-semibold text-primary px-2 py-0.5 rounded bg-primary/10">Next Due</span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-xs">
                    <span className="text-slate-500">Due Nov 01, 2023</span>
                    <span className="font-bold text-slate-900 dark:text-white">$2,400.00</span>
                  </div>
                </div>
                {/* Payment Item: Paid */}
                <div className="relative pl-8">
                  <div className="absolute left-0 top-1.5 h-[24px] w-[24px] rounded-full border-4 border-white dark:border-slate-900 bg-emerald-500 z-10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-[14px] text-white">check</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-slate-900 dark:text-white">October Rent</p>
                    <span className="text-xs font-semibold text-emerald-600 px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-900/20">Paid</span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-xs">
                    <span className="text-slate-500">Paid Oct 01, 2023</span>
                    <span className="font-bold text-slate-900 dark:text-white">$2,400.00</span>
                  </div>
                </div>
                {/* Payment Item: Overdue */}
                <div className="relative pl-8 opacity-75">
                  <div className="absolute left-0 top-1.5 h-[24px] w-[24px] rounded-full border-4 border-white dark:border-slate-900 bg-rose-500 z-10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-[14px] text-white">priority_high</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-slate-900 dark:text-white">Late Fee: Sep</p>
                    <span className="text-xs font-semibold text-rose-600 px-2 py-0.5 rounded bg-rose-50 dark:bg-rose-900/20">Overdue</span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-xs">
                    <span className="text-slate-500">Due Sep 05, 2023</span>
                    <span className="font-bold text-rose-600">$50.00</span>
                  </div>
                </div>
                {/* Payment Item: Paid */}
                <div className="relative pl-8">
                  <div className="absolute left-0 top-1.5 h-[24px] w-[24px] rounded-full border-4 border-white dark:border-slate-900 bg-emerald-500 z-10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-[14px] text-white">check</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-slate-900 dark:text-white">September Rent</p>
                    <span className="text-xs font-semibold text-emerald-600 px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-900/20">Paid</span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-xs">
                    <span className="text-slate-500">Paid Sep 03, 2023</span>
                    <span className="font-bold text-slate-900 dark:text-white">$2,400.00</span>
                  </div>
                </div>
                {/* Payment Item: Deposit */}
                <div className="relative pl-8">
                  <div className="absolute left-0 top-1.5 h-[24px] w-[24px] rounded-full border-4 border-white dark:border-slate-900 bg-emerald-500 z-10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-[14px] text-white">check</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-slate-900 dark:text-white">Security Deposit</p>
                    <span className="text-xs font-semibold text-emerald-600 px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-900/20">Paid</span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-xs">
                    <span className="text-slate-500">Paid Aug 15, 2023</span>
                    <span className="font-bold text-slate-900 dark:text-white">$4,800.00</span>
                  </div>
                </div>
              </div>
              <button className="mt-8 w-full rounded-lg border border-slate-200 dark:border-slate-700 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                View Detailed Ledger
              </button>
            </div>
          </section>
        </div>
      </div>
      {/* Additional Detail Sections */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Unit Details */}
        <section className="rounded-xl bg-white dark:bg-slate-900 p-6 shadow-sm border border-slate-200 dark:border-slate-800">
          <h3 className="font-bold text-slate-900 dark:text-white mb-4">Property &amp; Unit Details</h3>
          <div className="grid grid-cols-2 gap-y-4">
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Property Type</p>
              <p className="text-sm font-medium">Apartment Complex</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Unit Layout</p>
              <p className="text-sm font-medium">2 Bed / 2 Bath</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Square Footage</p>
              <p className="text-sm font-medium">1,150 sq. ft.</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Parking</p>
              <p className="text-sm font-medium">2 Assigned Spots</p>
            </div>
          </div>
        </section>
        {/* Lease Terms */}
        <section className="rounded-xl bg-white dark:bg-slate-900 p-6 shadow-sm border border-slate-200 dark:border-slate-800">
          <h3 className="font-bold text-slate-900 dark:text-white mb-4">Specific Terms</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50">
              <span className="text-sm text-slate-600 dark:text-slate-400">Pet Policy</span>
              <span className="text-sm font-semibold text-emerald-600">Allowed ($50/mo fee)</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50">
              <span className="text-sm text-slate-600 dark:text-slate-400">Smoking Policy</span>
              <span className="text-sm font-semibold text-rose-600">No Smoking</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50">
              <span className="text-sm text-slate-600 dark:text-slate-400">Maintenance Handling</span>
              <span className="text-sm font-semibold text-primary">Standard Landlord</span>
            </div>
          </div>
        </section>
      </div>
    </ManagerLayout>
  );
};

export default LeaseDetail;
