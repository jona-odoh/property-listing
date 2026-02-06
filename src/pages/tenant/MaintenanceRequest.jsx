import React from 'react';
import TenantLayout from '../../layouts/TenantLayout';

const MaintenanceRequest = () => {
  return (
    <TenantLayout>
      <div className="w-full max-w-3xl mx-auto">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 mb-6 text-sm">
          <a className="text-gray-500 hover:text-primary transition-colors" href="#">Maintenance</a>
          <span className="material-symbols-outlined text-xs text-gray-400">chevron_right</span>
          <span className="text-gray-900 dark:text-white font-medium">New Request</span>
        </nav>
        {/* Form Container (Card) */}
        <div className="bg-white dark:bg-[#1a2130] rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden">
          {/* Form Header */}
          <div className="px-8 pt-8 pb-4">
            <h1 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">Submit Maintenance Request</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Please provide details about the issue to help our team resolve it quickly.</p>
          </div>
          <form className="p-8 space-y-8" onSubmit={(e) => e.preventDefault()}>
            {/* Row 1: Category & Priority */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                  <span className="material-symbols-outlined text-base">category</span>
                  Issue Category
                </label>
                <select className="w-full rounded-lg border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 text-gray-900 dark:text-white h-12 px-4 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none appearance-none">
                  <option disabled defaultValue="">Select category...</option>
                  <option value="plumbing">Plumbing (Leak, Clog, Hot Water)</option>
                  <option value="electrical">Electrical (Outlets, Lighting)</option>
                  <option value="hvac">HVAC (Heating & Cooling)</option>
                  <option value="appliances">Appliances (Fridge, Oven, Washer)</option>
                  <option value="general">General (Walls, Locks, Doors)</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                  <span className="material-symbols-outlined text-base">priority_high</span>
                  Priority Level
                </label>
                <div className="flex h-12 bg-gray-50 dark:bg-gray-800/50 rounded-lg p-1 border border-gray-200 dark:border-gray-700">
                  <button className="flex-1 flex items-center justify-center rounded-md text-sm font-medium transition-all text-gray-500 hover:text-gray-700" type="button">Low</button>
                  <button className="flex-1 flex items-center justify-center rounded-md text-sm font-medium bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm ring-1 ring-gray-200 dark:ring-gray-600" type="button">Medium</button>
                  <button className="flex-1 flex items-center justify-center rounded-md text-sm font-medium transition-all text-gray-500 hover:text-gray-700" type="button">High</button>
                </div>
              </div>
            </div>
            {/* Emergency Banner */}
            <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 flex items-start gap-3">
              <span className="material-symbols-outlined text-amber-600 mt-0.5">info</span>
              <div>
                <p className="text-sm font-bold text-amber-800 dark:text-amber-400">Emergency Situation?</p>
                <p className="text-xs text-amber-700 dark:text-amber-500 mt-0.5">If this is a life-threatening emergency or active fire, please call <span className="font-bold underline">911</span> immediately. For building emergencies after hours, call <span class="font-bold">(555) 012-3456</span>.</p>
              </div>
            </div>
            {/* Row 2: Problem Description */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                <span className="material-symbols-outlined text-base">description</span>
                Problem Description
              </label>
              <textarea className="w-full min-h-[140px] rounded-lg border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 text-gray-900 dark:text-white p-4 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none resize-none" placeholder="Please describe the issue in detail. Include when it started and where specifically in the unit it is located..."></textarea>
              <div className="flex justify-end">
                <span className="text-xs text-gray-400">0 / 500 characters</span>
              </div>
            </div>
            {/* Row 3: Photo Upload */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                <span className="material-symbols-outlined text-base">add_a_photo</span>
                Photo Documentation (Optional)
              </label>
              <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50/50 dark:bg-gray-800/30 p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-all group">
                <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-3 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined">cloud_upload</span>
                </div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">Click to upload or drag and drop</p>
                <p className="text-xs text-gray-500 mt-1">PNG, JPG or JPEG (max. 10MB per file)</p>
              </div>
              <div className="grid grid-cols-4 gap-4 mt-2">
                {/* Placeholder for uploaded images */}
                <div className="aspect-square rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden border border-gray-200 dark:border-gray-700 relative group">
                  <img alt="Leaking faucet example" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDkm_f2bBnRSHQ2_w4tyrjxV8GUHKftfQLnQ5tFo1-TQ8db-cCFOwyr3svW6yWhSYuYK9X5yLvQnCK3Z-sJ6d9ti8NoZKPo1lg5tmDI54RozOROVGkR-mHBQbYnrLUgZeRBPlU5gBcn3mXOyqi9kSPDU5HX0luzAFqXj2_wiJrQrRS5XiBu1jSiziH8MqYRcRdRoSZwr3TudLJgks-2CuV7X6GZvXtZtgS5VzNDk0Jxi3QN5rTxr2mEkS7sc7284NCOVhDZ28Juwo" />
                  <button className="absolute top-1 right-1 size-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="material-symbols-outlined text-xs">close</span>
                  </button>
                </div>
                <div className="aspect-square rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center border border-gray-200 dark:border-gray-700 border-dashed">
                  <span className="material-symbols-outlined text-gray-400">add</span>
                </div>
              </div>
            </div>
            {/* Row 4: Permission */}
            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg flex items-center gap-3">
              <input className="size-5 rounded border-gray-300 text-primary focus:ring-primary" id="entryPermission" type="checkbox" />
              <label className="text-sm text-gray-700 dark:text-gray-300" htmlFor="entryPermission">
                I give permission for maintenance staff to enter my unit if I am not present at the time of service.
              </label>
            </div>
            {/* Form Footer Actions */}
            <div className="flex items-center justify-end gap-4 pt-4 border-t border-gray-100 dark:border-gray-800">
              <button className="px-6 py-3 rounded-lg text-sm font-bold text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors" type="button">
                Cancel
              </button>
              <button className="px-8 py-3 rounded-lg text-sm font-bold bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all flex items-center gap-2" type="submit">
                <span className="material-symbols-outlined text-base">send</span>
                Submit Request
              </button>
            </div>
          </form>
        </div>
        {/* Assistance Footer */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">Need help with your request? <a className="text-primary font-semibold underline decoration-primary/30" href="#">Contact support</a></p>
        </div>
      </div>
    </TenantLayout>
  );
};

export default MaintenanceRequest;
