
import React, { useEffect, useState } from 'react';
import { Gamepad2, Gavel, ShoppingBag, Sun } from 'lucide-react';

const SplashScreen = ({ onFinish }: { onFinish: () => void }) => {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    // Animation Timeline
    const t1 = setTimeout(() => setStage(1), 500); // Logo Appear
    const t2 = setTimeout(() => setStage(2), 1500); // Features Slide
    const t3 = setTimeout(() => setStage(3), 3500); // Exit
    const t4 = setTimeout(onFinish, 4000); // Unmount

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onFinish]);

  return (
    <div className={`fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center overflow-hidden transition-transform duration-700 ease-in-out ${stage === 3 ? '-translate-y-full' : 'translate-y-0'}`}>
      
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      <div className="absolute top-[-20%] left-[-20%] w-[600px] h-[600px] bg-neon-pink/10 blur-[100px] rounded-full animate-float"></div>
      <div className="absolute bottom-[-20%] right-[-20%] w-[600px] h-[600px] bg-neon-blue/10 blur-[100px] rounded-full animate-float" style={{ animationDelay: '2s' }}></div>

      {/* Main Logo Content */}
      <div className={`relative z-10 text-center transition-all duration-700 ${stage >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="flex items-center justify-center gap-2 mb-2">
           <Sun className="text-neon-yellow animate-spin-slow" size={32} />
           <span className="text-xs font-bold text-gray-400 tracking-[0.3em] uppercase">Nepal's First</span>
        </div>
        <h1 className="text-6xl font-bold text-white tracking-tighter mb-2 relative">
          <span className="neon-text mix-blend-overlay">Milijuli</span>
          <span className="absolute inset-0 text-neon-pink opacity-50 blur-sm animate-pulse">Milijuli</span>
        </h1>
        <p className="text-gray-400 font-mono text-sm">Next-Gen Thrift Marketplace</p>
      </div>

      {/* Feature Pills */}
      <div className={`mt-12 flex gap-4 transition-all duration-700 delay-300 ${stage >= 2 ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
        <FeatureCard icon={ShoppingBag} color="text-neon-green" label="Thrift" delay={0} />
        <FeatureCard icon={Gamepad2} color="text-neon-pink" label="Haggle" delay={100} />
        <FeatureCard icon={Gavel} color="text-neon-blue" label="Auction" delay={200} />
      </div>

      {/* Loading Bar */}
      <div className="absolute bottom-10 w-48 h-1 bg-gray-800 rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-neon-pink to-neon-blue w-full animate-[progress_3.5s_ease-in-out_forwards] origin-left scale-x-0"></div>
      </div>

      <style>{`
        @keyframes progress {
          0% { transform: scaleX(0); }
          100% { transform: scaleX(1); }
        }
      `}</style>
    </div>
  );
};

const FeatureCard = ({ icon: Icon, color, label, delay }: any) => (
  <div 
    className="flex flex-col items-center gap-2 p-4 bg-white/5 border border-white/5 rounded-2xl backdrop-blur-sm animate-in zoom-in duration-500 fill-mode-forwards opacity-0"
    style={{ animationDelay: `${delay}ms`, animationFillMode: 'forwards' }}
  >
    <Icon className={`${color} drop-shadow-[0_0_10px_currentColor]`} size={28} />
    <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">{label}</span>
  </div>
);

export default SplashScreen;
