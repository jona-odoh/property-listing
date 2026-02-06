import React from 'react';
import { Link } from 'react-router-dom';

const RegisterType = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark text-[#0d121b] dark:text-gray-100 min-h-screen flex flex-col font-display transition-colors duration-300">
      {/* Top Navigation Bar */}
      <header className="w-full bg-white dark:bg-[#1a2233] border-b border-gray-200 dark:border-gray-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white">
            <span className="material-symbols-outlined text-2xl">corporate_fare</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight">PropLease SaaS</h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-500 dark:text-gray-400 hidden sm:inline">Already have an account?</span>
          <Link className="text-sm font-semibold text-primary hover:underline" to="/login">Log In</Link>
        </div>
      </header>
      <main className="flex-1 flex flex-col items-center px-4 py-12 md:py-20">
        <div className="w-full max-w-4xl space-y-10">
          {/* Progress Stepper */}
          <div className="w-full max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-between relative">
              <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 dark:bg-gray-800 -translate-y-1/2 z-0"></div>
              {/* Step 1 */}
              <div className="relative z-10 flex flex-col items-center gap-2">
                <div className="size-10 rounded-full bg-primary text-white flex items-center justify-center font-bold ring-4 ring-white dark:ring-background-dark">1</div>
                <span className="text-xs font-bold text-primary">Account Type</span>
              </div>
              {/* Step 2 */}
              <div className="relative z-10 flex flex-col items-center gap-2">
                <div className="size-10 rounded-full bg-gray-200 dark:bg-gray-800 text-gray-500 dark:text-gray-400 flex items-center justify-center font-bold ring-4 ring-white dark:ring-background-dark">2</div>
                <span className="text-xs font-medium text-gray-500">Personal Info</span>
              </div>
              {/* Step 3 */}
              <div className="relative z-10 flex flex-col items-center gap-2">
                <div className="size-10 rounded-full bg-gray-200 dark:bg-gray-800 text-gray-500 dark:text-gray-400 flex items-center justify-center font-bold ring-4 ring-white dark:ring-background-dark">3</div>
                <span className="text-xs font-medium text-gray-500">Company Details</span>
              </div>
            </div>
          </div>
          {/* Header Content */}
          <div className="text-center space-y-3">
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-[#0d121b] dark:text-white">Create your account</h2>
            <p className="text-lg text-[#4c669a] dark:text-gray-400 max-w-xl mx-auto">Select the profile that best describes you to get started with our property management tools.</p>
          </div>
          {/* Role Selection Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            {/* Landlord Card */}
            <label className="relative group cursor-pointer">
              <input defaultChecked className="peer sr-only" name="account_type" type="radio" value="landlord" />
              <div className="h-full p-8 rounded-xl border-2 border-transparent bg-white dark:bg-[#1a2233] shadow-sm transition-all duration-200 peer-checked:border-primary peer-checked:ring-4 peer-checked:ring-primary/10 hover:shadow-md flex flex-col gap-6">
                <div className="size-16 rounded-xl bg-primary/10 text-primary flex items-center justify-center transition-transform group-hover:scale-110">
                  <span className="material-symbols-outlined !text-4xl">domain</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-[#0d121b] dark:text-white">I am a Landlord</h3>
                    <div className="size-6 rounded-full border-2 border-gray-200 dark:border-gray-700 flex items-center justify-center peer-checked:bg-primary">
                      <div className="size-2 bg-primary rounded-full opacity-0 peer-checked:opacity-100"></div>
                    </div>
                  </div>
                  <p className="text-[#4c669a] dark:text-gray-400 leading-relaxed">
                    Perfect for property owners and managers looking to list units, track leases, and automate rent collection across multiple properties.
                  </p>
                </div>
              </div>
              <div className="absolute top-4 right-4 text-primary opacity-0 peer-checked:opacity-100">
                <span className="material-symbols-outlined !text-2xl">check_circle</span>
              </div>
            </label>
            {/* Tenant Card */}
            <label className="relative group cursor-pointer">
              <input className="peer sr-only" name="account_type" type="radio" value="tenant" />
              <div className="h-full p-8 rounded-xl border-2 border-transparent bg-white dark:bg-[#1a2233] shadow-sm transition-all duration-200 peer-checked:border-primary peer-checked:ring-4 peer-checked:ring-primary/10 hover:shadow-md flex flex-col gap-6">
                <div className="size-16 rounded-xl bg-primary/10 text-primary flex items-center justify-center transition-transform group-hover:scale-110">
                  <span className="material-symbols-outlined !text-4xl">vpn_key</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-[#0d121b] dark:text-white">I am a Tenant</h3>
                    <div className="size-6 rounded-full border-2 border-gray-200 dark:border-gray-700 flex items-center justify-center">
                    </div>
                  </div>
                  <p className="text-[#4c669a] dark:text-gray-400 leading-relaxed">
                    Ideal for individuals looking to apply for properties, sign lease agreements digitally, and pay their rent conveniently online.
                  </p>
                </div>
              </div>
              <div className="absolute top-4 right-4 text-primary opacity-0 peer-checked:opacity-100">
                <span className="material-symbols-outlined !text-2xl">check_circle</span>
              </div>
            </label>
          </div>
          {/* Illustrative Support */}
          <div className="flex flex-wrap justify-center gap-10 py-8">
            <div className="flex flex-col items-center gap-4 max-w-[400px]">
              <div className="w-full h-48 bg-gray-200 dark:bg-gray-800 rounded-xl overflow-hidden shadow-inner">
                <img alt="Modern corporate building interior" className="w-full h-full object-cover mix-blend-overlay opacity-50" src="https://lh3.googleusercontent.com/aida-public/AB6AXuATBYrJYVk3rSs7M4pSzaOFOXJOyBu0zgbRX6zioDO_nUQ93J7zuxzkvjurvaStsI4xASpkcNtMLi-t2Stna4zdnBqGwtg6EvEZEW6kP5p2J4iPGWtgSbBuRdmUm98ZYdaCdYR-v6Twzav8uRaXm-eUF9L7hjLLhsjK_SqnmREVuUwIZC_T1MZVRp0RlEGE_tO3LpMT7BxEqtk0-SMvzEg6qc1g82I4q1pnJJH8Xc6vuwLpwn_h1kqVxf3Ln0t586Vj-q_fHuKWaSY" />
              </div>
            </div>
            <div className="flex flex-col items-center gap-4 max-w-[400px]">
              <div className="w-full h-48 bg-gray-200 dark:bg-gray-800 rounded-xl overflow-hidden shadow-inner">
                <img alt="Cozy modern apartment living room" className="w-full h-full object-cover mix-blend-overlay opacity-50" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfxs2PbIj5KcSa-rTEpOVdASO4Ehih-CUVDvQN1DRAq-9sqaoc1fBHvJePyaXXRwWlfhCNtPtk_0dXOuGneN7aK1dPzbSMJFdbfariNbzlXjin0FSMY_FXn3PcEx1SXChOqBQDfVcHFBYq8xNe5HCv2a79kwMw4pJcWNbB5xbtEEc8Y9PzOkgh64lyTUWz4PDWhncGD5DxxJRugwXuAy0ZC_j5rpy1-3t5vh_c0gDEbRvV-OBIuXDSmMvtaU4czK56VXIwaNyHaa8" />
              </div>
            </div>
          </div>
          {/* Action Area */}
          <div className="flex flex-col items-center gap-6 pt-6 border-t border-gray-200 dark:border-gray-800">
            <Link className="w-full max-w-md bg-primary text-white text-lg font-bold py-4 px-8 rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-primary/20 flex items-center justify-center gap-2 group" to="/register/details">
              Continue to Personal Info
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </Link>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Step 1 of 3: You can change your selection later in settings.
            </p>
          </div>
        </div>
      </main>
      {/* Footer Information */}
      <footer className="w-full py-8 text-center text-gray-400 dark:text-gray-600 text-xs">
        <div className="flex justify-center gap-6 mb-4">
          <Link className="hover:text-primary transition-colors" to="#">Privacy Policy</Link>
          <Link className="hover:text-primary transition-colors" to="#">Terms of Service</Link>
          <Link className="hover:text-primary transition-colors" to="#">Help Center</Link>
        </div>
        <p>© 2024 PropLease Management Systems. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default RegisterType;
