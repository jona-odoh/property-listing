import React from 'react';
import ManagerLayout from '../../layouts/ManagerLayout';

const TicketDetail = () => {
  return (
    <ManagerLayout>
      {/* Breadcrumb & Header Info */}
      <div className="mb-8">
        <nav className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-4">
          <a className="hover:text-primary transition-colors" href="#">Maintenance</a>
          <span className="material-symbols-outlined text-sm">chevron_right</span>
          <span className="font-medium text-slate-900 dark:text-white">Ticket #1042</span>
        </nav>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
              Leaking Kitchen Sink
              <span className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-red-200 dark:border-red-800">High Priority</span>
            </h2>
            <p className="mt-1 text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">calendar_today</span>
              Submitted Oct 24, 2023 at 10:30 AM • Unit 4B - Oak Ridge Apartments
            </p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
              <span className="material-symbols-outlined text-lg">print</span> Print Ticket
            </button>
            <button className="flex items-center gap-2 bg-primary text-white px-6 py-2 rounded-lg font-bold text-sm shadow-lg shadow-primary/20 hover:brightness-110 transition-all">
              <span className="material-symbols-outlined text-lg">chat_bubble</span> Message Tenant
            </button>
          </div>
        </div>
      </div>
      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Request Details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Description Card */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Request Description</h3>
                <span className="bg-primary/10 text-primary dark:bg-primary/20 text-blue-400 px-3 py-1 rounded-lg text-sm font-semibold uppercase tracking-wide">Plumbing</span>
              </div>
              <div className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 leading-relaxed">
                <p>Water is pooling under the kitchen cabinet whenever the dishwasher is running. I noticed it this morning after a heavy load. It seems to be coming from the main drain pipe or a seal near the base of the sink unit. I've placed a towel there for now, but it's soaking through quickly.</p>
                <p className="mt-4 font-medium text-slate-900 dark:text-white">Tenant: Marcus Peterson</p>
              </div>
            </div>
          </div>
          {/* Photos Gallery Card */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span className="material-symbols-outlined">image</span>
                Inspection Photos (3)
              </h3>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="group relative aspect-square rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800 cursor-pointer border border-slate-200 dark:border-slate-700">
                  <img alt="Leaking Sink" className="w-full h-full object-cover transition-transform group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWTh8WZfEW11JF39CY2d0qANVYt8X44jAnZbbcK7pCtkruZXxpJGd-xEORxMwrPs4i6WB8VWuZ4WezIlSeCSqmk_Cnw3CzCJ1NpqyGT8EapX39AMC0Mmq70nEs5NLupxF13vSFSxhfhOP5cN5KKPVL9LSOo3neCeHUCHOvJvMtb9NvOLfuXXgiyvO0Z2w9OB0g4SBMrJ_G3gd42zjrA_zjH7bhsq4Sl9tTszjbH692ftZuCRIiSwpFs_vEKqrwrJOknjtnC7F3X3w" />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                    <span className="material-symbols-outlined text-white text-3xl">zoom_in</span>
                  </div>
                </div>
                <div className="group relative aspect-square rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800 cursor-pointer border border-slate-200 dark:border-slate-700">
                  <img alt="Pipe Leak Detail" className="w-full h-full object-cover transition-transform group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAD3kYruzCTMHNXALFY4AgfzcqfctC_oSsGX_Crw_wDDsYUVwnFPNmnBOgTTHbr4yX8o6otGC0C-837CgCRTedpwP8TN1o7LlKUGTMFDE-my2QdVSbB0TYELCV8SgxfmTDXK6eGctpDPKL904XPsCfrpBsoOLQx9oifM4rw0R_QEB7vTdyLxMGZ0uBEcvm0HgEhWWPstiW7gt8dke4K88YD4BAPOXARjmPegmzPN-h7G97RQfLVTR5GGDbZpJmJDhnYYvOOGLTJW-U" />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                    <span className="material-symbols-outlined text-white text-3xl">zoom_in</span>
                  </div>
                </div>
                <div className="group relative aspect-square rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800 cursor-pointer border border-slate-200 dark:border-slate-700">
                  <img alt="Water on Floor" className="w-full h-full object-cover transition-transform group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuARGj6ASj4wA7ynxP4p-o7GCh6tN4fwr-pr4vQrMZxm2PPu9TXS2jthMdVe9el21YcOVfrsBILn3kZuo5_VIoYAoHAfJ81YjPycouEpEfWE6T2iOftWo3wl8ac8jRuO2kS86V23hRfKt3xgeO9nX8tp0JdzngvlwZXUWF03EzJEUKDo1W0qxoLoR3-5CC1Muhy-fDsvlzVg2I-XUdIi7E3hxZtA6JxNSS-qDEXcz5AgoKLipcPaHtTgu1i0CAPffFtV9dLcP9bfHbA" />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                    <span className="material-symbols-outlined text-white text-3xl">zoom_in</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Internal Notes Section */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
            <div className="p-6 border-b border-slate-100 dark:border-slate-800">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Internal Notes</h3>
            </div>
            <div className="p-6 space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">notes</span>
                </div>
                <div className="flex-grow">
                  <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4 mb-2">
                    <p className="text-sm text-slate-700 dark:text-slate-300">Called tenant at 11 AM - no answer. Left a voicemail asking for more details about the dishwasher cycle timing.</p>
                  </div>
                  <div className="text-xs text-slate-400 flex gap-3">
                    <span>Added by Sarah Miller</span>
                    <span>Oct 24, 11:15 AM</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">event</span>
                </div>
                <div className="flex-grow">
                  <div className="bg-slate-50 dark:bg-slate-800/50 rounded-lg p-4 mb-2">
                    <p className="text-sm text-slate-700 dark:text-slate-300">Scheduled initial inspection with "Pure Flow Plumbing" for Thursday afternoon.</p>
                  </div>
                  <div className="text-xs text-slate-400 flex gap-3">
                    <span>Added by Sarah Miller</span>
                    <span>Oct 24, 12:40 PM</span>
                  </div>
                </div>
              </div>
              {/* Add Note Field */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <textarea className="w-full rounded-lg border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-primary focus:border-primary transition-all text-sm" placeholder="Add an internal note..." rows="3"></textarea>
                <div className="flex justify-end mt-2">
                  <button className="bg-primary text-white px-4 py-2 rounded-lg font-bold text-xs">Add Note</button>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Right Sidebar: Action Items */}
        <div className="space-y-6">
          {/* Status & Vendor Card */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm sticky top-24">
            <div className="p-6 space-y-6">
              {/* Status Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-3">Ticket Status</label>
                <div className="relative">
                  <select className="w-full appearance-none bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg py-3 px-4 text-sm font-semibold focus:ring-primary focus:border-primary cursor-pointer">
                    <option value="pending">Pending Review</option>
                    <option selected defaultValue="in_progress">In Progress</option>
                    <option value="waiting_parts">Waiting on Parts</option>
                    <option value="resolved">Resolved</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">expand_more</span>
                </div>
              </div>
              {/* Vendor Assignment */}
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-3">Assign Contractor</label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                  <input className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg py-3 pl-10 pr-4 text-sm focus:ring-primary focus:border-primary" placeholder="Search vendors..." type="text" />
                </div>
                {/* Search Results / Selected Vendor */}
                <div className="mt-4 p-4 border border-primary/20 bg-primary/5 dark:bg-primary/10 rounded-lg">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="size-10 bg-white dark:bg-slate-800 rounded-full border border-primary/20 flex items-center justify-center">
                        <span className="material-symbols-outlined text-primary">plumbing</span>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white">Pure Flow Plumbing</h4>
                        <div className="flex items-center gap-1 text-[10px] text-amber-500">
                          <span className="material-symbols-outlined text-xs filled-icon">star</span>
                          <span className="material-symbols-outlined text-xs filled-icon">star</span>
                          <span className="material-symbols-outlined text-xs filled-icon">star</span>
                          <span className="material-symbols-outlined text-xs filled-icon">star</span>
                          <span className="material-symbols-outlined text-xs filled-icon">star_half</span>
                          <span className="text-slate-500 dark:text-slate-400 font-medium ml-1">4.8 (120 reviews)</span>
                        </div>
                      </div>
                    </div>
                    <button className="text-slate-400 hover:text-red-500">
                      <span className="material-symbols-outlined text-lg">close</span>
                    </button>
                  </div>
                </div>
              </div>
              {/* Secondary Actions */}
              <div className="pt-4 space-y-3">
                <button className="w-full flex items-center justify-center gap-2 py-3 border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold rounded-lg transition-all">
                  <span className="material-symbols-outlined text-lg">schedule_send</span>
                  Dispatch Vendor
                </button>
                <button className="w-full py-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 font-bold rounded-lg text-sm transition-all">
                  Mark as Non-Maintenance
                </button>
              </div>
            </div>
            {/* Additional Context Sidebar Card */}
            <div className="bg-slate-50 dark:bg-slate-800/40 p-6 border-t border-slate-100 dark:border-slate-800">
              <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-4">Location History</h4>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm">
                  <div className="size-8 rounded-lg bg-white dark:bg-slate-800 flex items-center justify-center shadow-sm border border-slate-200 dark:border-slate-700">
                    <span className="material-symbols-outlined text-slate-400 text-lg">history</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-slate-700 dark:text-slate-300 font-medium">3 tickets this year</span>
                    <span className="text-xs text-slate-500">Unit 4B Total Maintenance</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="size-8 rounded-lg bg-white dark:bg-slate-800 flex items-center justify-center shadow-sm border border-slate-200 dark:border-slate-700">
                    <span className="material-symbols-outlined text-slate-400 text-lg">person</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-slate-700 dark:text-slate-300 font-medium">Tenant for 2 years</span>
                    <span className="text-xs text-slate-500">Lease ends June 2024</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ManagerLayout>
  );
};

export default TicketDetail;
