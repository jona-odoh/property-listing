import React from 'react';
import TenantLayout from '../../layouts/TenantLayout';

const TenantDashboard = () => {
  return (
    <TenantLayout>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-8 rounded-xl border-2 border-primary/20 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 mb-4">Rent Due in 3 Days</span>
            <p className="text-slate-500 dark:text-slate-400 font-medium text-sm">Current Balance Due</p>
            <h3 className="text-4xl font-bold mt-1 tracking-tight">$1,250.00</h3>
            <p className="text-xs text-slate-400 mt-2 flex items-center gap-1">
              <span className="material-symbols-outlined text-xs">info</span>
              Includes base rent and utilities for Oct 2023
            </p>
          </div>
          <div className="flex flex-col gap-3 w-full md:w-auto">
            <button className="bg-primary hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-bold shadow-lg shadow-primary/25 transition-all flex items-center justify-center gap-2">
              <span className="material-symbols-outlined">payments</span>
              Pay Now
            </button>
            <button className="text-slate-600 dark:text-slate-400 text-sm font-bold hover:underline">View Breakdown</button>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
            <h4 className="font-bold text-lg mb-2">Need a Repair?</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">Submit a maintenance request for any issues in your unit. Our team is here to help.</p>
          </div>
          <button className="w-full mt-6 py-3 px-4 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white rounded-lg font-bold transition-colors flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-primary">add_circle</span>
            New Request
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-lg font-bold">Active Maintenance</h3>
              <button className="text-primary text-sm font-bold hover:underline">View History</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 dark:bg-slate-800/50">
                  <tr>
                    <th className="px-6 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Reference</th>
                    <th className="px-6 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Issue</th>
                    <th className="px-6 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Submitted</th>
                    <th className="px-6 py-3 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold">#MNT-8821</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-slate-400">Kitchen faucet leak</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-slate-400">2 days ago</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">Scheduled</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold">#MNT-8790</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-slate-400">HVAC Filter Change</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-slate-400">Oct 12, 2023</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">Completed</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-lg font-bold">Lease & Documents</h3>
            </div>
            <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center justify-between p-4 border border-slate-100 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-red-50 dark:bg-red-900/20 text-red-600 rounded">
                    <span className="material-symbols-outlined">picture_as_pdf</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold">Active Lease Agreement</p>
                    <p className="text-[10px] text-slate-500 uppercase">PDF • 2.4 MB • Updated Oct 2022</p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-slate-400 group-hover:text-primary">download</span>
              </div>
              <div className="flex items-center justify-between p-4 border border-slate-100 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded">
                    <span className="material-symbols-outlined">description</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold">Building Rules & Regs</p>
                    <p className="text-[10px] text-slate-500 uppercase">PDF • 1.1 MB • Updated Jan 2023</p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-slate-400 group-hover:text-primary">download</span>
              </div>
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-lg font-bold">Building Announcements</h3>
            </div>
            <div className="p-6">
              <ul className="space-y-6">
                <li className="relative flex gap-4">
                  <span className="absolute left-[13px] top-8 bottom-[-24px] w-[2px] bg-slate-100 dark:bg-slate-800"></span>
                  <div className="size-7 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 flex items-center justify-center shrink-0 z-10">
                    <span className="material-symbols-outlined text-[18px]">priority_high</span>
                  </div>
                  <div className="pb-2">
                    <p className="text-sm font-semibold">Elevator Maintenance</p>
                    <p className="text-xs text-slate-500 mt-0.5">West wing elevator will be out of service this Tuesday from 9 AM to 4 PM.</p>
                    <p className="text-[10px] text-slate-400 mt-2 font-medium uppercase">3 hours ago</p>
                  </div>
                </li>
                <li className="relative flex gap-4">
                  <span className="absolute left-[13px] top-8 bottom-[-24px] w-[2px] bg-slate-100 dark:bg-slate-800"></span>
                  <div className="size-7 rounded-full bg-blue-100 dark:bg-blue-900/30 text-primary flex items-center justify-center shrink-0 z-10">
                    <span className="material-symbols-outlined text-[18px]">celebration</span>
                  </div>
                  <div className="pb-2">
                    <p className="text-sm font-semibold">Rooftop Social Night</p>
                    <p className="text-xs text-slate-500 mt-0.5">Join us for cocktails and music this Friday at 7 PM on the terrace.</p>
                    <p className="text-[10px] text-slate-400 mt-2 font-medium uppercase">Yesterday</p>
                  </div>
                </li>
                <li className="relative flex gap-4">
                  <div className="size-7 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 flex items-center justify-center shrink-0 z-10">
                    <span className="material-symbols-outlined text-[18px]">notifications</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Winter Parking Policy</p>
                    <p className="text-xs text-slate-500 mt-0.5">Please review the updated winter parking rules effective Nov 1st.</p>
                    <p className="text-[10px] text-slate-400 mt-2 font-medium uppercase">2 days ago</p>
                  </div>
                </li>
              </ul>
              <button className="w-full mt-6 py-2.5 text-sm font-bold border border-slate-200 dark:border-slate-800 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                View All Updates
              </button>
            </div>
          </div>
          <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 p-6 text-white border border-slate-800">
            <div className="relative z-10">
              <h4 className="text-lg font-bold mb-2">Concierge Services</h4>
              <p className="text-xs text-slate-300 leading-relaxed mb-4">Book cleaning, laundry pickup, or package holding through our partner services.</p>
              <button className="px-4 py-2 bg-white text-slate-900 text-xs font-bold rounded-lg hover:bg-slate-100 transition-colors">Explore Services</button>
            </div>
            <div className="absolute -bottom-4 -right-4 opacity-10">
              <span className="material-symbols-outlined text-[120px]">room_service</span>
            </div>
          </div>
        </div>
      </div>
    </TenantLayout>
  );
};

export default TenantDashboard;
