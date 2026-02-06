import React from 'react';
import { Link } from 'react-router-dom';

const RegisterDetails = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display">
      {/* Navigation Header */}
      <header className="w-full bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="bg-primary p-1.5 rounded-lg">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path d="M8.57829 8.57829C5.52816 11.6284 3.451 15.5145 2.60947 19.7452C1.76794 23.9758 2.19984 28.361 3.85056 32.3462C5.50128 36.3314 8.29667 39.7376 11.8832 42.134C15.4698 44.5305 19.6865 45.8096 24 45.8096C28.3135 45.8096 32.5302 44.5305 36.1168 42.134C39.7033 39.7375 42.4987 36.3314 44.1494 32.3462C45.8002 28.361 46.2321 23.9758 45.3905 19.7452C44.549 15.5145 42.4718 11.6284 39.4217 8.57829L24 24L8.57829 8.57829Z" fill="currentColor"></path>
            </svg>
          </div>
          <span className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">PropManager</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-500 dark:text-gray-400 hidden sm:block">Already have an account?</span>
          <Link className="text-sm font-semibold text-primary hover:text-blue-700" to="/login">Sign In</Link>
        </div>
      </header>
      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-[520px] flex flex-col gap-8">
          {/* Progress Stepper */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center text-sm font-medium">
              <span className="text-primary uppercase tracking-wider text-xs">Step 2 of 4</span>
              <span className="text-gray-500 dark:text-gray-400">50% Completed</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-primary h-full w-1/2 rounded-full"></div>
            </div>
          </div>
          {/* Form Card */}
          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-gray-800 p-8 sm:p-10">
            <div className="mb-8">
              <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">Account Details</h1>
              <p className="text-gray-500 dark:text-gray-400 mt-2">Tell us a bit more about you and your business to get started.</p>
            </div>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              {/* Name Section */}
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300" htmlFor="full_name">Full Name</label>
                <div className="relative">
                  <input className="w-full bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-lg h-12 px-4 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-900 dark:text-white placeholder:text-gray-400" id="full_name" placeholder="John Doe" type="text" />
                </div>
              </div>
              {/* Email Section */}
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300" htmlFor="email">Email Address</label>
                <input className="w-full bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-lg h-12 px-4 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-900 dark:text-white placeholder:text-gray-400" id="email" placeholder="john@company.com" type="email" />
              </div>
              {/* Password Section */}
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300" htmlFor="password">Create Password</label>
                <div className="relative">
                  <input className="w-full bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-lg h-12 px-4 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-900 dark:text-white placeholder:text-gray-400" id="password" placeholder="••••••••" type="password" />
                  <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200" type="button">
                    <span className="material-symbols-outlined text-xl">visibility</span>
                  </button>
                </div>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-1">
                  <span className="material-symbols-outlined text-[14px]">info</span>
                  Minimum 8 characters with at least one number.
                </p>
              </div>
              {/* Divider */}
              <div className="py-2 flex items-center gap-4">
                <div className="h-px bg-gray-100 dark:bg-gray-800 flex-grow"></div>
                <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Business Info</span>
                <div className="h-px bg-gray-100 dark:bg-gray-800 flex-grow"></div>
              </div>
              {/* Company Name */}
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300" htmlFor="company_name">Company Name</label>
                <input className="w-full bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-lg h-12 px-4 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-900 dark:text-white placeholder:text-gray-400" id="company_name" placeholder="Acme Property Management" type="text" />
              </div>
              {/* Phone Number */}
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300" htmlFor="phone">Phone Number</label>
                <div className="flex gap-2">
                  <div className="w-24 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg h-12 flex items-center justify-center gap-1 cursor-pointer">
                    <img alt="US Flag" className="w-5 h-3.5 object-cover rounded-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_FZPsvHCQwpGqGdu8b91n2G4tgk3aDQEmVVQWYlenguVFJ0U3Onsz6rJ3CCGDgO3HUPNmOfFIjPdYY1Vo3-CYTXS5Yjo1jboj2obtuQvhKPu8YN9nAtRHd1l3sSSguBAEY8JQUX_ao3IMMjqF1JrBuIVsw4lx9eNKqJB3qx0vPEljnRPgCGmYLa4eFDi4nnQzw61mg0n-90iyNbHcV_h_r8K86eQeh42BTjl_wBtPWHk_GiQ6FHhVUAiSjG-Od_vi2DGOWX3ZrqA" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">+1</span>
                  </div>
                  <input className="flex-grow bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 rounded-lg h-12 px-4 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-900 dark:text-white placeholder:text-gray-400" id="phone" placeholder="(555) 000-0000" type="tel" />
                </div>
              </div>
              {/* Checkbox */}
              <div className="flex items-start gap-3 pt-2">
                <input className="mt-1 h-4 w-4 rounded border-gray-300 dark:border-gray-700 text-primary focus:ring-primary" id="terms" type="checkbox" />
                <label className="text-sm text-gray-600 dark:text-gray-400 leading-tight" htmlFor="terms">
                  I agree to the <Link className="text-primary font-medium hover:underline" to="#">Terms of Service</Link> and <Link className="text-primary font-medium hover:underline" to="#">Privacy Policy</Link>.
                </label>
              </div>
              {/* Actions */}
              <div className="pt-6 space-y-4">
                <Link to="/verify-email" className="w-full bg-primary hover:bg-blue-700 text-white font-bold py-4 rounded-lg shadow-lg shadow-primary/20 transition-all flex items-center justify-center gap-2">
                  Create Account
                  <span className="material-symbols-outlined text-lg">arrow_forward</span>
                </Link>
                <div className="flex justify-center">
                  <Link className="flex items-center gap-1 text-sm font-semibold text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors" to="/register">
                    <span className="material-symbols-outlined text-lg">arrow_back</span>
                    Back to previous step
                  </Link>
                </div>
              </div>
            </form>
          </div>
          {/* Trust Badges / Footer */}
          <div className="flex flex-col items-center gap-4 text-gray-400 dark:text-gray-600">
            <p className="text-xs font-medium uppercase tracking-[0.2em]">Trusted by 10,000+ Landlords</p>
            <div className="flex gap-8 opacity-40 grayscale filter">
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-xl">verified_user</span>
                <span className="text-xs font-bold">Secure SSL</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-xl">shield</span>
                <span className="text-xs font-bold">Data Protected</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* Simple Footer */}
      <footer className="p-6 text-center">
        <p className="text-[11px] text-gray-400 dark:text-gray-600">
          © 2024 PropManager SaaS Platform. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default RegisterDetails;
