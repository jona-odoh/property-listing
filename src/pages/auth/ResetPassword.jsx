import React from 'react';
import { Link } from 'react-router-dom';

const ResetPassword = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col font-display transition-colors duration-300">
      {/* Top Navigation Bar */}
      <header className="w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="text-primary">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.57829 8.57829C5.52816 11.6284 3.451 15.5145 2.60947 19.7452C1.76794 23.9758 2.19984 28.361 3.85056 32.3462C5.50128 36.3314 8.29667 39.7376 11.8832 42.134C15.4698 44.5305 19.6865 45.8096 24 45.8096C28.3135 45.8096 32.5302 44.5305 36.1168 42.134C39.7033 39.7375 42.4987 36.3314 44.1494 32.3462C45.8002 28.361 46.2321 23.9758 45.3905 19.7452C44.549 15.5145 42.4718 11.6284 39.4217 8.57829L24 24L8.57829 8.57829Z" fill="currentColor"></path>
              </svg>
            </div>
            <h2 className="text-slate-900 dark:text-white text-xl font-bold tracking-tight">PropManager</h2>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-slate-600 dark:text-slate-400 text-sm font-medium hover:text-primary transition-colors">Help Center</button>
            <button className="bg-primary text-white text-sm font-bold px-4 py-2 rounded-lg hover:bg-blue-700 transition-all">Support</button>
          </div>
        </div>
      </header>
      {/* Main Content Area */}
      <main className="flex-grow flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {/* Auth Card */}
          <div className="bg-white dark:bg-slate-900 p-8 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                <span className="material-symbols-outlined text-primary text-3xl">lock_reset</span>
              </div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Set New Password</h1>
              <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm">Choose a strong password to protect your property management account.</p>
            </div>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              {/* New Password Input */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2" htmlFor="new-password">New Password</label>
                <div className="relative group">
                  <input className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none pr-12" id="new-password" name="new-password" placeholder="••••••••" required type="password" />
                  <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200" type="button">
                    <span className="material-symbols-outlined text-xl">visibility</span>
                  </button>
                </div>
              </div>
              {/* Confirm Password Input */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2" htmlFor="confirm-password">Confirm New Password</label>
                <div className="relative group">
                  <input className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none pr-12" id="confirm-password" name="confirm-password" placeholder="••••••••" required type="password" />
                  <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200" type="button">
                    <span className="material-symbols-outlined text-xl">visibility</span>
                  </button>
                </div>
              </div>
              {/* Password Requirements Checklist */}
              <div className="bg-background-light dark:bg-slate-800/50 p-4 rounded-lg space-y-3">
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Password Requirements</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <span className="material-symbols-outlined text-green-500 text-lg">check_circle</span>
                    <span>At least 8 characters</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <span className="material-symbols-outlined text-slate-400 dark:text-slate-600 text-lg">radio_button_unchecked</span>
                    <span>At least one number (0-9)</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                    <span className="material-symbols-outlined text-slate-400 dark:text-slate-600 text-lg">radio_button_unchecked</span>
                    <span>One special character (!@#$%^&amp;*)</span>
                  </li>
                </ul>
                {/* Strength Meter */}
                <div className="mt-4">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Strength</span>
                    <span className="text-[10px] font-bold text-slate-600 dark:text-slate-400">Weak</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-1/3 rounded-full"></div>
                  </div>
                </div>
              </div>
              {/* Submit Button */}
              <button className="w-full bg-primary text-white font-bold py-3.5 rounded-lg hover:bg-blue-700 transform transition-active active:scale-[0.98] shadow-lg shadow-primary/20" type="submit">
                Reset Password
              </button>
            </form>
            {/* Footer Navigation */}
            <div className="mt-8 text-center">
              <Link className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors" to="/login">
                <span className="material-symbols-outlined text-lg">arrow_back</span>
                Back to Login
              </Link>
            </div>
          </div>
          {/* Additional Links/Security Message */}
          <div className="mt-10 text-center space-y-4">
            <div className="flex items-center justify-center gap-6 opacity-60">
              <span className="material-symbols-outlined text-2xl" title="Secure Encryption">encrypted</span>
              <span className="material-symbols-outlined text-2xl" title="Two-Factor Authentication Ready">vibration</span>
              <span className="material-symbols-outlined text-2xl" title="Verified Identity">verified_user</span>
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-600">
              PropManager uses bank-level security to protect your property data. <br/>
              © 2024 PropManager SaaS Inc. All rights reserved.
            </p>
          </div>
        </div>
      </main>
      {/* Success Toast (Hidden by default, used for the 'Completion' state logic) */}
      <div className="fixed bottom-8 right-8 hidden">
        <div className="bg-white dark:bg-slate-900 border-l-4 border-green-500 p-4 rounded-lg shadow-xl flex items-center gap-4 max-w-sm">
          <span className="material-symbols-outlined text-green-500 text-3xl">check_circle</span>
          <div>
            <p className="font-bold text-slate-900 dark:text-white">Password Updated</p>
            <p className="text-sm text-slate-500">Redirecting to login dashboard...</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
