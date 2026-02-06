import React from 'react';
import { Link } from 'react-router-dom';

const TenantOnboarding = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-[#0d121b] dark:text-white transition-colors duration-200 min-h-screen flex flex-col">
      {/* Top Navigation */}
      <header className="flex items-center justify-between border-b border-solid border-[#e7ebf3] dark:border-gray-800 px-6 lg:px-40 py-4 bg-white dark:bg-background-dark/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white">
            <span className="material-symbols-outlined">domain</span>
          </div>
          <h2 className="text-lg font-bold tracking-tight">PropManager</h2>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-6 mr-6">
            <a className="text-sm font-medium hover:text-primary transition-colors" href="#">Support</a>
            <a className="text-sm font-medium hover:text-primary transition-colors" href="#">Help Center</a>
          </div>
          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="material-symbols-outlined text-primary">person</span>
          </div>
        </div>
      </header>
      <main className="flex-1 flex flex-col items-center py-10 px-4">
        <div className="max-w-[800px] w-full flex flex-col gap-8">
          {/* Hero & Progress */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-extrabold tracking-tight">Welcome Home, Alex!</h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-lg mx-auto">
              Your lease for <b>Unit 4B</b> has been approved. Let's get you set up and ready for move-in day.
            </p>
            <div className="mt-8 max-w-md mx-auto">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-primary">Onboarding Progress</span>
                <span className="text-sm font-medium">Step 1 of 3 (33%)</span>
              </div>
              <div className="h-2.5 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: '33%' }}></div>
              </div>
              <p className="text-xs text-gray-500 mt-2 flex items-center justify-center gap-1">
                <span className="material-symbols-outlined text-[14px]">lock</span>
                Secure and encrypted connection
              </p>
            </div>
          </div>
          {/* Property Summary Card */}
          <section className="bg-white dark:bg-gray-900 rounded-xl border border-[#e7ebf3] dark:border-gray-800 p-6 shadow-sm">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="w-full md:w-1/3 aspect-[4/3] rounded-lg overflow-hidden relative">
                <div className="absolute inset-0 bg-primary/5 flex items-center justify-center">
                  <span className="material-symbols-outlined text-4xl text-primary/40">home</span>
                </div>
                <img alt="Modern apartment exterior" className="w-full h-full object-cover relative z-10" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDayIQ57H6BTh5hr0sb8cIqIycDW9yOrtmSeX-FmVPXeLFLhAwZUjpvT4naL_1g6GMwIFm3bGjvTu-X4ptfvTEXW_3ZUnmRwZ-RAaTy2phXF6chKSKMV25L73qjPGZTuUf-J7ERIVe2dIjSERUytaHYEQZ4_GXzdaV9RUm2S3GykxJG4ZwA1bbkXZFaj9KMGPxlWhCcazmtfiP5HwApTGzNMpwwFOP2pQ2h9d8RLPhU86s-xLg9mJhu2rtj6wc9qnIfubsHyjLj9gg" />
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-primary mb-1">
                  <span className="material-symbols-outlined text-sm">location_on</span>
                  <span className="text-xs font-bold uppercase tracking-wider">Lease Location</span>
                </div>
                <h2 className="text-2xl font-bold mb-1">123 Maple Street</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Unit 4B • Seattle, WA 98101</p>
                <div className="grid grid-cols-2 gap-4 border-t border-gray-100 dark:border-gray-800 pt-4">
                  <div>
                    <p className="text-[10px] uppercase text-gray-400 font-bold">Landlord</p>
                    <p className="font-semibold text-sm">Prestige Property Group</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase text-gray-400 font-bold">Move-In Date</p>
                    <p className="font-semibold text-sm">Oct 1st, 2023</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* Verification Form */}
          <section className="bg-white dark:bg-gray-900 rounded-xl border border-[#e7ebf3] dark:border-gray-800 overflow-hidden shadow-sm">
            <div className="p-6 border-b border-[#e7ebf3] dark:border-gray-800 flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <span className="material-symbols-outlined text-primary">verified_user</span>
              </div>
              <div>
                <h3 className="font-bold text-lg">Verify Your Details</h3>
                <p className="text-sm text-gray-500">Required for lease finalization and safety.</p>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold">Social Security Number / ID</label>
                  <div className="relative">
                    <input className="w-full rounded-lg border-gray-200 dark:border-gray-700 dark:bg-background-dark focus:ring-primary focus:border-primary px-4 py-2.5" placeholder="Last 4 digits" type="password" />
                    <span className="absolute right-3 top-2.5 material-symbols-outlined text-gray-400">visibility_off</span>
                  </div>
                  <p className="text-[11px] text-gray-400">Used for identity verification only.</p>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold">Government Issued ID</label>
                  <button className="w-full flex items-center justify-between border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-lg p-2.5 text-sm text-gray-500 hover:border-primary/50 transition-colors">
                    <span className="flex items-center gap-2"><span className="material-symbols-outlined text-lg">upload_file</span> Upload Photo ID</span>
                    <span className="material-symbols-outlined text-lg">add_circle</span>
                  </button>
                </div>
              </div>
              <div className="pt-4 border-t border-gray-50 dark:border-gray-800">
                <h4 className="text-sm font-bold mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-lg text-primary">contact_emergency</span>
                  Emergency Contact
                </h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-500">Contact Name</label>
                    <input className="w-full rounded-lg border-gray-200 dark:border-gray-700 dark:bg-background-dark focus:ring-primary focus:border-primary px-4 py-2" placeholder="Full Name" type="text" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-500">Phone Number</label>
                    <input className="w-full rounded-lg border-gray-200 dark:border-gray-700 dark:bg-background-dark focus:ring-primary focus:border-primary px-4 py-2" placeholder="(555) 000-0000" type="tel" />
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* Payment CTA */}
          <section className="bg-primary/5 dark:bg-primary/10 rounded-xl border border-primary/20 p-8 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1 space-y-2 text-center md:text-left">
              <h3 className="text-xl font-bold">Set Up Your Rent Payment</h3>
              <p className="text-gray-600 dark:text-gray-400">Link your bank account (ACH) or credit card to enable automatic payments. Never worry about late fees again.</p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-2">
                <span className="flex items-center gap-1 text-[11px] font-bold text-primary/70 uppercase tracking-widest">
                  <span className="material-symbols-outlined text-[16px]">credit_card</span> Secure
                </span>
                <span className="flex items-center gap-1 text-[11px] font-bold text-primary/70 uppercase tracking-widest">
                  <span className="material-symbols-outlined text-[16px]">bolt</span> Instant
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-3 min-w-[200px] w-full md:w-auto">
              <button className="bg-primary hover:bg-primary/90 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
                Set Up Payment <span className="material-symbols-outlined">arrow_forward</span>
              </button>
              <button className="text-sm font-medium text-gray-500 hover:text-gray-800 dark:hover:text-white py-1">
                Remind me later
              </button>
            </div>
          </section>
          {/* Footer Info */}
          <footer className="mt-8 pb-12 flex flex-col md:flex-row justify-between items-center text-gray-400 text-xs gap-4 border-t border-gray-100 dark:border-gray-800 pt-8">
            <p>© 2023 PropManager SaaS Inc. All rights reserved.</p>
            <div className="flex gap-6">
              <a className="hover:text-primary underline-offset-4 hover:underline" href="#">Terms of Service</a>
              <a className="hover:text-primary underline-offset-4 hover:underline" href="#">Privacy Policy</a>
              <a className="hover:text-primary underline-offset-4 hover:underline text-primary/80 font-semibold" href="#">Need Help?</a>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default TenantOnboarding;
