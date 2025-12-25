
import React, { useState } from 'react';
import { Eye, EyeOff, ArrowRight, Chrome, Mail, User, Store, Shield, Moon, Sun } from 'lucide-react';

interface AuthProps {
  onLogin: (role: 'USER' | 'VENDOR' | 'ADMIN') => void;
  isDarkMode?: boolean;
  toggleDarkMode?: () => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin, isDarkMode = true, toggleDarkMode }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call for standard login (Default to User)
    setTimeout(() => {
      setIsLoading(false);
      onLogin('USER');
    }, 1500);
  };

  const handleDemoLogin = (role: 'USER' | 'VENDOR' | 'ADMIN') => {
    setIsLoading(true);
    setTimeout(() => {
      onLogin(role);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#050505] relative overflow-hidden flex flex-col items-center justify-center p-6 transition-colors duration-500">
      
      {/* Theme Toggle */}
      <button 
        onClick={toggleDarkMode}
        className="absolute top-6 right-6 p-3 rounded-full bg-white dark:bg-white/10 border border-gray-200 dark:border-white/10 text-gray-600 dark:text-white hover:scale-110 transition-transform z-50 shadow-lg backdrop-blur-md"
      >
        {isDarkMode ? <Sun size={20} className="text-yellow-400" fill="currentColor"/> : <Moon size={20} className="text-purple-600" fill="currentColor"/>}
      </button>

      {/* Ambient Background */}
      <div className="absolute top-[-10%] left-[-20%] w-[600px] h-[600px] bg-neon-pink/20 dark:bg-neon-pink/20 blur-[120px] rounded-full animate-float pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-20%] w-[500px] h-[500px] bg-neon-blue/20 dark:bg-neon-blue/20 blur-[100px] rounded-full animate-float pointer-events-none" style={{ animationDelay: '2s' }} />
      <div className="absolute top-[40%] left-[60%] w-[200px] h-[200px] bg-neon-purple/20 dark:bg-neon-purple/20 blur-[80px] rounded-full animate-pulse-neon pointer-events-none" />

      {/* Content */}
      <div className="w-full max-w-sm relative z-10">
        <div className="text-center mb-8">
          <h1 className="text-6xl font-black neon-text text-gray-900 dark:text-white tracking-tighter mb-2 drop-shadow-lg">
            Milijuli.
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-xs font-bold tracking-[0.3em] uppercase opacity-80">The Future of Thrift</p>
        </div>

        <div className="glass-panel rounded-[2.5rem] p-8 shadow-2xl border border-white/40 dark:border-white/10 relative overflow-hidden">
          {/* Subtle shimmer on card */}
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />

          <div className="flex gap-4 mb-8 relative z-10 bg-gray-100 dark:bg-black/30 p-1 rounded-2xl">
            <button 
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm ${isLogin ? 'bg-white dark:bg-white/10 text-black dark:text-white shadow' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
            >
              Log In
            </button>
            <button 
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all shadow-sm ${!isLogin ? 'bg-white dark:bg-white/10 text-black dark:text-white shadow' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
            {!isLogin && (
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase ml-2 tracking-wider">Username</label>
                <input 
                  type="text" 
                  placeholder="@cool_kid"
                  className="w-full bg-white/50 dark:bg-black/40 border border-gray-200 dark:border-white/10 rounded-2xl px-5 py-3.5 text-gray-900 dark:text-white text-sm focus:border-neon-pink focus:ring-1 focus:ring-neon-pink/50 outline-none transition-all placeholder:text-gray-400"
                />
              </div>
            )}
            
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase ml-2 tracking-wider">Email</label>
              <input 
                type="email" 
                placeholder="hello@example.com"
                className="w-full bg-white/50 dark:bg-black/40 border border-gray-200 dark:border-white/10 rounded-2xl px-5 py-3.5 text-gray-900 dark:text-white text-sm focus:border-neon-pink focus:ring-1 focus:ring-neon-pink/50 outline-none transition-all placeholder:text-gray-400"
              />
            </div>

            <div className="space-y-1 relative">
              <label className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase ml-2 tracking-wider">Password</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="••••••••"
                  className="w-full bg-white/50 dark:bg-black/40 border border-gray-200 dark:border-white/10 rounded-2xl px-5 py-3.5 text-gray-900 dark:text-white text-sm focus:border-neon-pink focus:ring-1 focus:ring-neon-pink/50 outline-none transition-all placeholder:text-gray-400"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-white"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full py-4 mt-6 bg-gradient-to-r from-neon-pink to-purple-600 rounded-2xl font-bold text-white shadow-lg shadow-purple-500/30 flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-70 group"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  {isLogin ? 'Enter Milijuli' : 'Join the Hype'} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform"/>
                </>
              )}
            </button>
          </form>

          {/* DEMO LOGIN SECTION */}
          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-white/10 relative z-10">
             <p className="text-[9px] font-bold text-gray-400 uppercase text-center mb-4 tracking-widest flex items-center justify-center gap-2">
               <span className="text-neon-yellow animate-pulse">⚡</span> Instant Demo Access
             </p>
             <div className="grid grid-cols-3 gap-3">
                <button 
                  onClick={() => handleDemoLogin('USER')}
                  className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white/50 dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:bg-white dark:hover:bg-white/10 hover:border-neon-blue hover:shadow-neon-blue/20 hover:shadow-lg transition-all group active:scale-95"
                >
                   <User size={20} className="text-neon-blue mb-1 group-hover:scale-110 transition-transform" />
                   <span className="text-[10px] font-bold text-gray-600 dark:text-gray-300">Buyer</span>
                </button>
                <button 
                  onClick={() => handleDemoLogin('VENDOR')}
                  className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white/50 dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:bg-white dark:hover:bg-white/10 hover:border-neon-pink hover:shadow-neon-pink/20 hover:shadow-lg transition-all group active:scale-95"
                >
                   <Store size={20} className="text-neon-pink mb-1 group-hover:scale-110 transition-transform" />
                   <span className="text-[10px] font-bold text-gray-600 dark:text-gray-300">Vendor</span>
                </button>
                <button 
                  onClick={() => handleDemoLogin('ADMIN')}
                  className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white/50 dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:bg-white dark:hover:bg-white/10 hover:border-red-500 hover:shadow-red-500/20 hover:shadow-lg transition-all group active:scale-95"
                >
                   <Shield size={20} className="text-red-500 mb-1 group-hover:scale-110 transition-transform" />
                   <span className="text-[10px] font-bold text-gray-600 dark:text-gray-300">Admin</span>
                </button>
             </div>
          </div>

          <p className="text-center text-[10px] text-gray-400 mt-6 font-mono opacity-50">
            Secure • Encrypted • Private
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
