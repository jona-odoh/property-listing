import React from 'react';
import { Link } from 'react-router-dom';

const Login = () => {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-white dark:bg-background-dark">
      {/* Left Side: Hero Image */}
      <div className="hidden lg:flex lg:w-3/5 relative overflow-hidden bg-primary">
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div
          className="absolute inset-0 w-full h-full bg-center bg-no-repeat bg-cover transition-transform duration-700 hover:scale-105"
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDiJprQI3tOtLYVCT1Xi9GXGFmPv4gepr6Q_B4OdiI-E4SyZ93JfVpsWRqwA4Fioprw1nzSF2nufnuN_oCIX-HBYbqyH7pxGDRI4HFZ8D0hib7Q-6ndDua9LvGTEci3Iee6vGMtF9OB6LtvxMyhRLoREd472INQ28ZiSFQDaDdwW454Cx-hnfnoAYoAGSVmVn2LUIIR0KqRyzJ7C_dMCONmQ6v-_p_x9ymr6hI850KD3mu6Ht1XfZw5P1Ep46zCMpGmJ0B0mnPr3n4')" }}
        >
        </div>
        {/* Branding Overlay */}
        <div className="absolute inset-0 z-20 flex flex-col justify-between p-12 text-white">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-3xl">domain</span>
            </div>
            <span className="text-2xl font-bold tracking-tight">PropManage AI</span>
          </div>
          <div>
            <h1 className="text-5xl font-bold leading-tight mb-4">Streamline your entire <br/>real estate portfolio.</h1>
            <p className="text-xl text-white/80 max-w-lg leading-relaxed">The unified workspace for property managers, lease administrators, and owners.</p>
          </div>
          <div className="flex gap-4 text-sm text-white/60">
            <span>© 2024 PropManage Inc.</span>
            <span>•</span>
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
          </div>
        </div>
      </div>
      {/* Right Side: Login Form */}
      <div className="w-full lg:w-2/5 flex flex-col justify-center px-8 sm:px-16 md:px-24 lg:px-12 xl:px-24 bg-white dark:bg-background-dark">
        <div className="max-w-[440px] w-full mx-auto">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Welcome Back</h2>
            <p className="text-gray-500 dark:text-gray-400">Please enter your details to sign in.</p>
          </div>
          {/* Form */}
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2" htmlFor="email">Email Address</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl">mail</span>
                <input className="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all dark:text-white placeholder:text-gray-400" id="email" name="email" placeholder="name@company.com" type="email" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2" htmlFor="password">Password</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl">lock</span>
                <input className="w-full pl-10 pr-10 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all dark:text-white placeholder:text-gray-400" id="password" name="password" placeholder="••••••••" type="password" />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200" type="button">
                  <span className="material-symbols-outlined text-xl">visibility</span>
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded cursor-pointer" id="remember-me" name="remember-me" type="checkbox" />
                <label className="ml-2 block text-sm text-gray-600 dark:text-gray-400 cursor-pointer" htmlFor="remember-me">
                  Remember me
                </label>
              </div>
              <div className="text-sm">
                <Link to="/forgot-password" className="font-medium text-primary hover:underline transition-all">Forgot password?</Link>
              </div>
            </div>
            <button className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 group" type="submit">
              Sign In
              <span className="material-symbols-outlined text-xl group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
          </form>
          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-200 dark:border-gray-700"></span>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white dark:bg-background-dark text-gray-500 uppercase tracking-wider text-[10px] font-bold">Or continue with</span>
            </div>
          </div>
          {/* SSO Buttons */}
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 py-3 px-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <img alt="Google Logo" className="w-5 h-5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBlpjVMfuJ8huMjwJ_WGXCkjXmYhHdkt06FnstZLhBx1JkgMraLYH3GSawnbb5DyPCYLsXnReUjn-ni3mNpqJ-ETskW12PAmt9-W05Z7tSR8x11F1jBhnt0_0-joKQMg40gSaqwEIC-PQX99F9jbHyM0hTYxuX6WGPbqkcA0rSUI1Nu-_WF_ZPLhd_O8NSk_Vzt3KspzjKOnHQRTxmmW1w7QCN5eryD-Plp8IgnV47heQKgYdKaRfLo645NOOPzys3Z2ydhjJ34Ugk" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Google</span>
            </button>
            <button className="flex items-center justify-center gap-2 py-3 px-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <img alt="Microsoft Logo" className="w-5 h-5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-4M0ZKEX7ZrQsyoSljXZxcT2FN_8a0ZkBWJX0TG51q29Y19WXL8xSxnmn3ysO0LRvV9XOcObncKlmxL-mFfgEYsWqBr7Lw1HFYz7CQaqXvQRiRyekSSqty5g1YXWeaci_oNdPg9yeASd3D-T3RLiC9FY3filM4dwLEMNGesoBcM64-ZezwrABcT6KSj2t0IZjeM_Oo6E2g1X5FTGyPQjjgKIQaLvm0F0Z-I86C-ve3DOeKGKkX6253SlaYQcTwCK6NfYr16Zj3hk" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Microsoft</span>
            </button>
          </div>
          {/* Footer Link */}
          <p className="mt-10 text-center text-sm text-gray-500 dark:text-gray-400">
            Don't have an account?
            <Link className="font-semibold text-primary hover:underline ml-1" to="/register">Create an Account</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
