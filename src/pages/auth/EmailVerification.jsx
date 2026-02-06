import React from 'react';
import { Link } from 'react-router-dom';

const EmailVerification = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display min-h-screen flex flex-col">
      {/* Top Navigation Bar */}
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#e7ebf3] dark:border-white/10 bg-white dark:bg-[#1a2130] px-6 lg:px-10 py-3 w-full">
        <div className="flex items-center gap-3 text-[#0d121b] dark:text-white">
          <div className="text-primary">
            <span className="material-symbols-outlined text-3xl">domain</span>
          </div>
          <h2 className="text-[#0d121b] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">PropLease SaaS</h2>
        </div>
        <div className="flex items-center gap-4">
          <button className="flex items-center justify-center rounded-lg h-10 bg-[#e7ebf3] dark:bg-white/10 text-[#0d121b] dark:text-white px-4 text-sm font-bold gap-2">
            <span className="material-symbols-outlined text-lg">help</span>
            <span>Support</span>
          </button>
        </div>
      </header>
      {/* Main Content Area */}
      <main className="flex-grow flex items-center justify-center p-4">
        <div className="w-full max-w-[480px] bg-white dark:bg-[#1a2130] rounded-xl shadow-xl border border-[#e7ebf3] dark:border-white/5 overflow-hidden">
          {/* Illustration Header */}
          <div className="bg-primary/5 dark:bg-primary/10 py-10 flex flex-col items-center justify-center">
            <div className="relative">
              <div className="size-20 bg-primary/20 dark:bg-primary/30 rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-4xl">mark_email_unread</span>
              </div>
              <div className="absolute -top-1 -right-1 size-6 bg-primary rounded-full border-4 border-white dark:border-[#1a2130] flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-[12px] font-bold">priority_high</span>
              </div>
            </div>
          </div>
          {/* Verification Form Content */}
          <div className="p-8 md:p-10 flex flex-col text-center">
            <h1 className="text-[#0d121b] dark:text-white text-2xl md:text-3xl font-bold tracking-tight mb-2">Verify your email</h1>
            <p className="text-[#4f5b71] dark:text-gray-400 text-sm md:text-base leading-relaxed mb-8">
              We've sent a 6-digit code to <span className="font-semibold text-[#0d121b] dark:text-white">alex.smith@example.com</span>. Please enter it below to confirm your account.
            </p>
            {/* 6-Digit Code Input */}
            <div className="flex justify-between gap-2 md:gap-3 mb-8">
              <input className="otp-input w-12 h-14 md:w-14 md:h-16 text-center text-xl font-bold border-2 border-[#cfd7e7] dark:border-white/10 bg-transparent rounded-lg text-[#0d121b] dark:text-white transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" maxLength="1" type="text" defaultValue="4" />
              <input className="otp-input w-12 h-14 md:w-14 md:h-16 text-center text-xl font-bold border-2 border-[#cfd7e7] dark:border-white/10 bg-transparent rounded-lg text-[#0d121b] dark:text-white transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" maxLength="1" type="text" defaultValue="9" />
              <input autoFocus className="otp-input w-12 h-14 md:w-14 md:h-16 text-center text-xl font-bold border-2 border-primary bg-transparent rounded-lg text-[#0d121b] dark:text-white transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" maxLength="1" type="text" />
              <input className="otp-input w-12 h-14 md:w-14 md:h-16 text-center text-xl font-bold border-2 border-[#cfd7e7] dark:border-white/10 bg-transparent rounded-lg text-[#0d121b] dark:text-white transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" maxLength="1" type="text" />
              <input className="otp-input w-12 h-14 md:w-14 md:h-16 text-center text-xl font-bold border-2 border-[#cfd7e7] dark:border-white/10 bg-transparent rounded-lg text-[#0d121b] dark:text-white transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" maxLength="1" type="text" />
              <input className="otp-input w-12 h-14 md:w-14 md:h-16 text-center text-xl font-bold border-2 border-[#cfd7e7] dark:border-white/10 bg-transparent rounded-lg text-[#0d121b] dark:text-white transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" maxLength="1" type="text" />
            </div>
            {/* Primary Action */}
            <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-lg transition-colors shadow-lg shadow-primary/20 mb-6 flex items-center justify-center gap-2">
              <span>Verify Account</span>
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
            {/* Secondary Actions & Recovery */}
            <div className="space-y-4">
              <p className="text-sm text-[#4f5b71] dark:text-gray-400">
                Didn't receive the code?
                <span className="inline-flex items-center gap-1 font-semibold text-[#0d121b] dark:text-white opacity-50 ml-1">
                  Resend in <span className="tabular-nums">0:59</span>
                </span>
              </p>
              <div className="h-px w-full bg-[#e7ebf3] dark:bg-white/5 my-4"></div>
              <Link className="inline-flex items-center gap-1 text-sm text-primary font-semibold hover:underline" to="/register/details">
                <span className="material-symbols-outlined text-sm">edit</span>
                Change email address
              </Link>
            </div>
          </div>
        </div>
      </main>
      {/* Footer */}
      <footer className="p-6 text-center">
        <p className="text-xs text-[#4f5b71] dark:text-gray-500">
          © 2024 PropLease SaaS. Secure Property Management.
        </p>
      </footer>
    </div>
  );
};

export default EmailVerification;
