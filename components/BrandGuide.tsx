
import React from 'react';
import { Palette, Type, MousePointer, Layout, Zap, CheckCircle, Smartphone } from 'lucide-react';

const BrandGuide = () => {
  return (
    <div className="pb-24 pt-8 px-6 bg-[#050505] min-h-screen text-white">
      <div className="mb-10">
        <h1 className="text-4xl font-bold neon-text mb-2">Milijuli UI Kit</h1>
        <p className="text-gray-400">Design System v1.0 • Neon Glassmorphism</p>
      </div>

      {/* 1. Colors */}
      <section className="mb-12">
        <h2 className="text-xl font-bold flex items-center gap-2 mb-6 border-b border-white/10 pb-2">
          <Palette className="text-neon-pink" /> Color Palette
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <ColorCard name="Cyber Pink" hex="#ff00ff" bg="bg-neon-pink" text="text-black" />
          <ColorCard name="Electric Blue" hex="#00ffff" bg="bg-neon-blue" text="text-black" />
          <ColorCard name="Toxic Green" hex="#39ff14" bg="bg-neon-green" text="text-black" />
          <ColorCard name="Deep Purple" hex="#bf00ff" bg="bg-neon-purple" text="text-white" />
          <ColorCard name="Warning Yellow" hex="#ffff00" bg="bg-neon-yellow" text="text-black" />
          <ColorCard name="Void Black" hex="#050505" bg="bg-[#050505]" text="text-white" border />
        </div>
      </section>

      {/* 2. Typography */}
      <section className="mb-12">
        <h2 className="text-xl font-bold flex items-center gap-2 mb-6 border-b border-white/10 pb-2">
          <Type className="text-neon-blue" /> Typography (Space Grotesk)
        </h2>
        <div className="space-y-6 bg-white/5 p-6 rounded-2xl border border-white/10">
          <div>
            <p className="text-xs text-gray-500 mb-1">Display XL</p>
            <h1 className="text-4xl font-bold">Milijuli Marketplace</h1>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Heading L</p>
            <h2 className="text-2xl font-bold">Premium Thrift Finds</h2>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Body / Paragraph</p>
            <p className="text-gray-300 leading-relaxed">
              Experience the future of interactive social commerce in Nepal. Haggle with AI, bid in real-time, and discover unique fashion from verified local vendors.
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 mb-1">Micro Label</p>
            <span className="text-[10px] uppercase tracking-widest font-bold text-neon-pink">Verified Seller</span>
          </div>
        </div>
      </section>

      {/* 3. Buttons & Inputs */}
      <section className="mb-12">
        <h2 className="text-xl font-bold flex items-center gap-2 mb-6 border-b border-white/10 pb-2">
          <MousePointer className="text-neon-green" /> Components
        </h2>
        
        <div className="space-y-4">
          <div className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-4">
            <h3 className="text-sm text-gray-400 font-bold mb-4">Buttons</h3>
            <button className="w-full py-3 rounded-xl bg-neon-pink text-black font-bold shadow-[0_0_15px_rgba(255,0,255,0.4)]">
              Primary Action (Glow)
            </button>
            <button className="w-full py-3 rounded-xl bg-white/5 border border-white/10 text-white font-bold hover:bg-white/10">
              Secondary Action
            </button>
            <button className="w-full py-3 rounded-xl bg-gradient-to-r from-neon-purple to-blue-600 text-white font-bold">
              Gradient Special
            </button>
          </div>

          <div className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-4">
            <h3 className="text-sm text-gray-400 font-bold mb-4">Inputs</h3>
            <input 
              type="text" 
              placeholder="Search products..." 
              className="w-full bg-black border border-white/10 rounded-full px-5 py-3 text-sm focus:border-neon-blue focus:outline-none focus:ring-1 focus:ring-neon-blue/50 transition-all placeholder:text-gray-600"
            />
          </div>
        </div>
      </section>

      {/* 4. Glass Cards */}
      <section className="mb-12">
        <h2 className="text-xl font-bold flex items-center gap-2 mb-6 border-b border-white/10 pb-2">
          <Layout className="text-neon-purple" /> Glass Cards
        </h2>
        <div className="p-6 rounded-2xl glass-card relative overflow-hidden group">
           <div className="absolute top-0 right-0 w-32 h-32 bg-neon-pink/10 blur-[40px] rounded-full group-hover:bg-neon-pink/20 transition-colors" />
           <div className="relative z-10">
             <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center mb-4 text-neon-pink">
                <Zap size={20} />
             </div>
             <h3 className="text-lg font-bold mb-1">Glassmorphism Panel</h3>
             <p className="text-sm text-gray-400">
                Standard container for dashboard widgets, product details, and floating elements. 
                Uses backdrop-blur(10px) and a subtle linear gradient.
             </p>
           </div>
        </div>
      </section>

      <div className="text-center text-xs text-gray-600 font-mono mt-10">
        Milijuli Design System v1.0 • Built with Tailwind CSS
      </div>
    </div>
  );
};

const ColorCard = ({ name, hex, bg, text, border = false }: any) => (
  <div className={`p-4 rounded-xl ${bg} ${text} ${border ? 'border border-white/20' : ''} flex flex-col justify-between h-24 shadow-lg`}>
    <span className="font-bold text-sm">{name}</span>
    <span className="font-mono text-xs opacity-80">{hex}</span>
  </div>
);

export default BrandGuide;
