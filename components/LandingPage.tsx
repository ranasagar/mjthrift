
import React, { useEffect, useState, useRef, ReactNode } from 'react';
import { ArrowRight, ShoppingBag, Gavel, Gamepad2, Star, Download, Play, Globe, Sun, Moon, MonitorDown, Zap, Tag, Sparkles, X, ChevronRight, Ticket, GraduationCap, Clock } from 'lucide-react';

interface LandingPageProps {
  onLaunchApp: (productId?: string) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onLaunchApp, isDarkMode, toggleDarkMode }) => {
  const [scrollY, setScrollY] = useState(0);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  // Optimized Scroll Listener
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.pageYOffset);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // PWA Install Prompt Listener
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInstallClick = () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choiceResult: any) => {
        if (choiceResult.outcome === 'accepted') {
          console.log('User accepted the A2HS prompt');
        }
        setDeferredPrompt(null);
      });
    }
  };

  // Auction Items linked to INITIAL_PRODUCTS IDs
  // We use real IDs from constants.ts (p2, p5, p1) so deep linking works
  const auctionItems = [
     { id: 'p5', img: "https://images.unsplash.com/photo-1516478177764-9fe5bd7e9717?w=600", title: "Jordan 1 Chicago", price: "Rs. 28,000", bids: 45 },
     { id: 'p2', img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600", title: "Cyber Bomber", price: "Rs. 4,500", bids: 12 },
     { id: 'p1', img: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600", title: "TNF Nuptse", price: "Rs. 8,500", bids: 28 }, // treating as auction for demo
     { id: 'p3', img: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600", title: "Retro Cam", price: "Rs. 12,000", bids: 8 },
     { id: 'p7', img: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=600", title: "Nike Dunk Panda", price: "Rs. 18,000", bids: 32 },
  ];

  return (
    <div className={`min-h-screen font-sans selection:bg-neon-pink selection:text-black transition-colors duration-500 overflow-x-hidden ${isDarkMode ? 'bg-[#050505] text-white' : 'bg-[#e0e0e0] text-black'}`}>
      
      {/* GLOBAL NOISE TEXTURE */}
      <div className="fixed inset-0 opacity-[0.04] pointer-events-none z-[100] mix-blend-overlay" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
      </div>

      {/* --- NAVIGATION --- */}
      <nav className="fixed top-6 left-0 right-0 z-50 px-4 md:px-6 flex justify-center pointer-events-none">
        <div className="bg-white/10 dark:bg-black/40 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-full px-6 py-3 flex items-center justify-between gap-8 pointer-events-auto shadow-2xl animate-in slide-in-from-top duration-700">
           <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-neon-pink rounded-full animate-pulse"/>
              <span className="text-lg font-black tracking-tighter">MILIJULI.</span>
           </div>
           <div className="flex items-center gap-3">
              <button onClick={toggleDarkMode} className="p-2 rounded-full hover:bg-white/10 transition-colors">
                {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button onClick={() => onLaunchApp()} className="bg-white dark:bg-white text-black px-5 py-2 rounded-full font-bold text-xs hover:scale-105 active:scale-95 transition-transform">
                OPEN APP
              </button>
           </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[100vh] flex flex-col items-center justify-center overflow-hidden">
         {/* Parallax Background Orbs */}
         <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-purple-600/30 rounded-full blur-[120px]" 
                 style={{ transform: `translateY(${scrollY * 0.2}px)` }} />
            <div className="absolute bottom-[-10%] right-[-10%] w-[700px] h-[700px] bg-neon-blue/20 rounded-full blur-[120px]" 
                 style={{ transform: `translateY(${scrollY * -0.1}px)` }} />
         </div>

         {/* Floating Parallax Elements (Desktop Only) */}
         <ParallaxElement speed={-0.3} className="absolute top-[20%] left-[10%] z-10 hidden lg:block">
            <div className="w-56 h-72 bg-white dark:bg-[#111] rounded-2xl p-3 border border-gray-200 dark:border-white/10 shadow-2xl rotate-[-12deg] hover:rotate-0 transition-transform duration-500 hover:scale-110">
               <div className="w-full h-40 bg-gray-200 dark:bg-black rounded-xl mb-3 overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover"/>
               </div>
               <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-sm">Jordan 1 Retro</span>
                  <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded-full">SOLD</span>
               </div>
               <div className="flex justify-between items-center text-xs text-gray-500">
                  <span>Size: US 9</span>
                  <span className="font-mono">Rs. 25k</span>
               </div>
            </div>
         </ParallaxElement>

         <ParallaxElement speed={0.4} className="absolute bottom-[20%] right-[10%] z-10 hidden lg:block">
            <div className="w-48 h-48 bg-black text-white rounded-2xl border border-white/20 flex flex-col items-center justify-center shadow-2xl rotate-[12deg] hover:rotate-[24deg] transition-transform">
               <Ticket size={48} className="text-neon-pink mb-2" />
               <h3 className="font-black text-2xl">WINNER!</h3>
               <p className="text-xs text-gray-400">50% OFF Coupon</p>
            </div>
         </ParallaxElement>

         {/* Hero Content */}
         <div className="relative z-20 text-center px-4 mt-10">
            <Reveal>
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-1 rounded-full border border-black/10 dark:border-white/10 bg-white/5 backdrop-blur-md">
                 <span className="w-1.5 h-1.5 bg-neon-green rounded-full animate-pulse"/>
                 <span className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-80">Nepal's #1 Social Marketplace</span>
              </div>
            </Reveal>
            
            <h1 className="text-[18vw] md:text-[10rem] font-black leading-[0.85] tracking-tighter mb-6 mix-blend-difference text-black dark:text-white pointer-events-none select-none">
               <ParallaxText speed={0.15}>THRIFT</ParallaxText>
               <ParallaxText speed={-0.15} className="text-transparent bg-clip-text bg-gradient-to-r from-neon-pink to-purple-600">VERSE</ParallaxText>
            </h1>

            <Reveal delay={0.2}>
              <p className="text-lg md:text-2xl font-medium max-w-2xl mx-auto mb-10 leading-relaxed opacity-70">
                 Stop scrolling boring feeds. <br/>
                 Start <span className="text-neon-pink font-bold">haggling</span>, <span className="text-neon-blue font-bold">gaming</span>, and <span className="text-neon-green font-bold">winning</span> verified vintage drops.
              </p>
            </Reveal>

            <Reveal delay={0.4}>
               <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                  <button onClick={() => onLaunchApp()} className="group relative px-8 py-4 bg-black dark:bg-white text-white dark:text-black font-bold rounded-2xl text-lg overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-xl">
                     <span className="relative z-10 flex items-center gap-2">Start Exploring <ArrowRight className="group-hover:translate-x-1 transition-transform"/></span>
                     <div className="absolute inset-0 bg-neon-pink translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"/>
                  </button>
                  {deferredPrompt && (
                     <button onClick={handleInstallClick} className="px-8 py-4 rounded-2xl font-bold border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/10 transition-colors flex items-center gap-2">
                        <Download size={18}/> Install App
                     </button>
                  )}
               </div>
            </Reveal>
         </div>
         
         <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
            <MonitorDown size={24} />
         </div>
      </section>

      {/* --- MARQUEE SEPARATOR --- */}
      <div className="rotate-[-2deg] bg-neon-green py-4 overflow-hidden border-y-4 border-black dark:border-white relative z-30 scale-110 shadow-xl">
         <div className="animate-marquee whitespace-nowrap flex gap-12 text-black font-black text-4xl uppercase tracking-tighter italic">
            {Array(8).fill("NO FAKES • JUST DRIP • VERIFIED VENDORS • PLAY TO WIN •").map((t, i) => (
               <span key={i}>{t}</span>
            ))}
         </div>
      </div>

      {/* --- FEATURE 1: BENTO GRID --- */}
      <section className="py-32 px-4 relative">
         <div className="max-w-7xl mx-auto">
            <Reveal className="mb-16 text-center">
               <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">NOT JUST <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-pink to-orange-500">SHOPPING.</span></h2>
               <p className="text-xl opacity-60">It's a sport. It's a vibe. It's Milijuli.</p>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               {/* Card 1: Games */}
               <Reveal className="md:col-span-2 relative group overflow-hidden rounded-[2.5rem] bg-gray-100 dark:bg-[#111] border border-gray-200 dark:border-white/10 h-[350px] md:h-[400px]">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent group-hover:from-purple-500/20 transition-colors"/>
                  <div className="absolute top-8 left-8 z-10">
                     <div className="bg-black text-white p-3 rounded-2xl w-fit mb-4"><Gamepad2 size={32}/></div>
                     <h3 className="text-3xl font-black mb-2">Gamified Haggling</h3>
                     <p className="opacity-70 max-w-sm">Don't just ask for a discount. Challenge the vendor to Ludo, Spin the Wheel, or Quiz Duel to win it.</p>
                  </div>
                  <img src="https://cdn.dribbble.com/users/418188/screenshots/16450630/media/f6e72534f37df529c29991208929734e.png?resize=1000x750&vertical=center" className="absolute -bottom-10 -right-10 w-3/4 object-contain opacity-80 group-hover:scale-105 transition-transform duration-500 rotate-[-5deg]"/>
               </Reveal>

               {/* Card 2: Auction */}
               <Reveal delay={0.1} className="relative group overflow-hidden rounded-[2.5rem] bg-gray-100 dark:bg-[#111] border border-gray-200 dark:border-white/10 h-[350px] md:h-[400px]">
                  <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent group-hover:from-red-500/20 transition-colors"/>
                  <div className="absolute top-8 left-8 z-10">
                     <div className="bg-red-500 text-white p-3 rounded-2xl w-fit mb-4"><Gavel size={32}/></div>
                     <h3 className="text-3xl font-black mb-2">Live Auctions</h3>
                     <p className="opacity-70">Grails starting at Rs. 1. Bid fast before the timer hits zero.</p>
                  </div>
                  <div className="absolute bottom-8 right-8 text-6xl font-black opacity-10">
                     <CountdownTimer duration={3600} />
                  </div>
               </Reveal>

               {/* Card 3: Verified */}
               <Reveal delay={0.2} className="relative group overflow-hidden rounded-[2.5rem] bg-gray-100 dark:bg-[#111] border border-gray-200 dark:border-white/10 h-[300px]">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent group-hover:from-green-500/20 transition-colors"/>
                  <div className="flex flex-col items-center justify-center h-full text-center p-6">
                     <div className="bg-neon-green text-black p-4 rounded-full mb-4 shadow-[0_0_20px_#39ff14]"><Sparkles size={32}/></div>
                     <h3 className="text-2xl font-black mb-2">100% Verified</h3>
                     <p className="opacity-70">Every vendor is vetted. No scams, no fakes. Just pure heat.</p>
                  </div>
               </Reveal>

               {/* Card 4: Community */}
               <Reveal delay={0.3} className="md:col-span-2 relative group overflow-hidden rounded-[2.5rem] bg-black text-white h-[300px]">
                  <img src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=1200" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500"/>
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"/>
                  <div className="absolute bottom-8 left-8 z-10">
                     <h3 className="text-4xl font-black mb-2">Join the Community</h3>
                     <p className="opacity-80 max-w-md">Follow your favorite shops, build your feed, and get notified when they drop.</p>
                  </div>
                  <button onClick={() => onLaunchApp()} className="absolute bottom-8 right-8 bg-white text-black p-4 rounded-full hover:scale-110 transition-transform">
                     <ArrowRight size={24}/>
                  </button>
               </Reveal>
            </div>
         </div>
      </section>

      {/* --- STUDENT PROMO SECTION (NEW) --- */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-br from-indigo-950 via-purple-900 to-black text-white">
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
         <ParallaxElement speed={0.1} className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-indigo-500/20 to-transparent pointer-events-none" />
         
         <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 text-center md:text-left">
               <Reveal>
                  <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md">
                     <GraduationCap size={16} className="text-neon-green" />
                     <span className="text-[10px] font-bold uppercase tracking-wider">Milijuli Student Program</span>
                  </div>
                  <h2 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
                     TURN YOUR <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-teal-400">ID CARD</span> INTO <br/> BUSINESS.
                  </h2>
                  <p className="text-xl text-indigo-200 mb-8 max-w-lg mx-auto md:mx-0">
                     Got a valid Student ID? Start selling instantly with <strong>0% Platform Fees</strong> and <strong>Premium Tools</strong> unlocked for free.
                  </p>
                  <button onClick={() => onLaunchApp()} className="px-8 py-4 bg-white text-indigo-900 font-bold rounded-2xl shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:scale-105 transition-transform flex items-center gap-3 mx-auto md:mx-0">
                     Apply with Student ID <ArrowRight size={20} />
                  </button>
               </Reveal>
            </div>

            <div className="flex-1 relative">
               <ParallaxElement speed={-0.2} className="relative z-10">
                  <div className="w-80 h-52 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-2xl rotate-[-6deg] hover:rotate-0 transition-transform duration-500">
                     <div className="flex justify-between items-start mb-8">
                        <div className="w-12 h-12 bg-gray-300 rounded-full" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Tribhuvan_University_logo.svg/1200px-Tribhuvan_University_logo.svg.png" className="w-10 opacity-50 grayscale" />
                     </div>
                     <div className="space-y-2">
                        <div className="w-3/4 h-3 bg-white/20 rounded-full" />
                        <div className="w-1/2 h-3 bg-white/20 rounded-full" />
                     </div>
                     <div className="absolute bottom-4 right-4 text-neon-green font-mono text-xs font-bold border border-neon-green px-2 py-1 rounded">VERIFIED</div>
                  </div>
               </ParallaxElement>
               
               <ParallaxElement speed={0.3} className="absolute -bottom-10 -left-10 z-20">
                  <div className="bg-neon-green text-black font-black text-xl px-6 py-3 rounded-full rotate-[12deg] shadow-xl">
                     0% FEES
                  </div>
               </ParallaxElement>

               <ParallaxElement speed={0.1} className="absolute -top-10 -right-10 z-0">
                  <div className="w-64 h-64 bg-indigo-500/30 rounded-full blur-[60px]" />
               </ParallaxElement>
            </div>
         </div>
      </section>

      {/* --- LIVE AUCTION TICKER (AUTO-SLIDING) --- */}
      <section className="py-12 md:py-20 landscape:py-4 bg-black text-white relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"/>
         
         <div className="max-w-7xl mx-auto px-6 mb-8 md:mb-10 landscape:mb-4 relative z-10 flex justify-between items-end">
            <Reveal>
               <div className="flex items-center gap-2 text-red-500 font-bold mb-2 landscape:mb-1 landscape:text-xs">
                  <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"/> LIVE NOW
               </div>
               <h2 className="text-4xl md:text-5xl landscape:text-3xl font-black tracking-tighter">THE DROP</h2>
            </Reveal>
            <button onClick={() => onLaunchApp()} className="hidden md:flex items-center gap-2 text-sm font-bold border-b border-white pb-1 hover:text-gray-300 transition-colors">
               View All Auctions <ChevronRight size={14}/>
            </button>
         </div>

         {/* Auto-Sliding Marquee Gallery */}
         <div className="relative w-full overflow-hidden">
            <div className="flex gap-3 md:gap-5 animate-marquee-slow w-max hover:pause">
                {/* We double the items to create a seamless loop effect */}
                {[...auctionItems, ...auctionItems, ...auctionItems].map((item, i) => (
                   <div 
                     key={i} 
                     className="min-w-[150px] landscape:min-w-[130px] md:min-w-[240px] lg:min-w-[280px] group relative cursor-pointer" 
                     onClick={() => onLaunchApp(item.id)} // Deep Link
                   >
                      <div className="relative aspect-[3/4] rounded-[1rem] md:rounded-[1.5rem] overflow-hidden mb-3 landscape:mb-1 border border-white/10 bg-gray-900 shadow-2xl">
                         <img src={item.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"/>
                         <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90"/>
                         
                         <div className="absolute bottom-3 left-3 right-3 landscape:bottom-2 landscape:left-2 landscape:right-2 md:bottom-5 md:left-5 md:right-5">
                            <div className="flex justify-between items-end">
                               <div>
                                  <h3 className="text-xs landscape:text-[10px] md:text-base font-bold mb-0.5 line-clamp-1">{item.title}</h3>
                                  <p className="text-neon-pink font-mono text-[10px] landscape:text-[8px] md:text-xs">Current: {item.price}</p>
                               </div>
                               <div className="bg-white text-black w-6 h-6 landscape:w-5 landscape:h-5 md:w-8 md:h-8 rounded-full flex items-center justify-center group-hover:bg-neon-pink transition-colors">
                                  <Gavel size={12} className="md:w-4 md:h-4 landscape:w-3 landscape:h-3"/>
                               </div>
                            </div>
                         </div>
                         
                         <div className="absolute top-2 left-2 md:top-3 md:left-3 bg-black/60 backdrop-blur-md px-1.5 py-0.5 md:px-2 md:py-1 rounded-full text-[8px] md:text-[10px] landscape:text-[8px] font-bold border border-red-500/50 flex items-center gap-1 text-white">
                            <Clock size={8} className="text-red-500 md:w-2.5 md:h-2.5"/>
                            <CountdownTimer duration={3600 + (i * 1500)} /> {/* Staggered times */}
                         </div>

                         <div className="absolute top-2 right-2 md:top-3 md:right-3 bg-red-600/90 backdrop-blur-md text-white text-[8px] md:text-[10px] landscape:text-[8px] font-bold px-1.5 py-0.5 md:px-2 md:py-1 rounded-full animate-pulse border border-red-400/50">
                            {item.bids} BIDS
                         </div>
                      </div>
                   </div>
                ))}
            </div>
         </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="min-h-[90vh] flex items-center justify-center relative overflow-hidden bg-white dark:bg-[#050505] text-black dark:text-white">
         
         <div className="relative z-10 text-center px-6">
            <Reveal>
               <h2 className="text-7xl md:text-[12rem] font-black leading-none mb-4 tracking-tighter">
                  JOIN THE <br/> <span className="text-transparent bg-clip-text bg-gradient-to-b from-neon-pink to-purple-600">HYPE.</span>
               </h2>
            </Reveal>
            
            <Reveal delay={0.2}>
               <p className="text-xl opacity-60 mb-12 max-w-lg mx-auto">
                  Available on iOS, Android and Web. <br/>Download now and get <span className="text-neon-green font-bold">500 MT</span> welcome bonus.
               </p>
            </Reveal>
            
            <div className="flex flex-col md:flex-row justify-center gap-6">
               {deferredPrompt ? (
                  <button 
                    onClick={handleInstallClick}
                    className="flex items-center gap-4 px-8 py-5 bg-black dark:bg-white text-white dark:text-black rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-2xl group"
                  >
                     <MonitorDown size={28} className="group-hover:animate-bounce" />
                     <div className="text-left">
                        <p className="text-[10px] font-bold uppercase tracking-wider opacity-60">Install App</p>
                        <p className="text-xl font-bold leading-none">Add to Home</p>
                     </div>
                  </button>
               ) : (
                  <>
                     <button onClick={() => onLaunchApp()} className="flex items-center gap-4 px-8 py-5 bg-black dark:bg-white text-white dark:text-black rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-2xl group">
                        <Globe size={28} className="group-hover:animate-spin-slow" />
                        <div className="text-left">
                           <p className="text-[10px] font-bold uppercase tracking-wider opacity-60">Web Version</p>
                           <p className="text-xl font-bold leading-none">Launch Now</p>
                        </div>
                     </button>
                     <div className="flex gap-4 items-center opacity-50 grayscale hover:grayscale-0 transition-all cursor-not-allowed">
                        <Download size={24}/>
                        <span className="text-sm font-mono">App Store Coming Soon</span>
                     </div>
                  </>
               )}
            </div>
         </div>

         {/* Abstract footer shapes */}
         <ParallaxElement speed={-0.2} className="absolute bottom-0 left-0 w-full h-1/2 opacity-30 pointer-events-none">
             <div className="w-[800px] h-[800px] bg-gradient-to-t from-neon-blue to-transparent rounded-full blur-[100px] absolute -bottom-1/2 -left-1/4"/>
             <div className="w-[800px] h-[800px] bg-gradient-to-t from-neon-pink to-transparent rounded-full blur-[100px] absolute -bottom-1/2 -right-1/4"/>
         </ParallaxElement>
      </section>

      <footer className="py-8 text-center text-[10px] font-bold uppercase tracking-widest opacity-30 border-t border-black/10 dark:border-white/10">
         © 2025 Milijuli. Crafted with ❤️ in Kathmandu.
      </footer>

      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee { animation: marquee 30s linear infinite; }
        /* Slower marquee for auto-sliding cards */
        .animate-marquee-slow { animation: marquee 60s linear infinite; }
        .hover\:pause:hover { animation-play-state: paused; }
      `}</style>
    </div>
  );
};

// --- UTILITY COMPONENTS ---

// Ticking Countdown Timer
const CountdownTimer = ({ duration }: { duration: number }) => {
   const [timeLeft, setTimeLeft] = useState(duration);

   useEffect(() => {
      const timer = setInterval(() => {
         setTimeLeft(prev => {
            if (prev <= 0) return duration; // Loop reset
            return prev - 1;
         });
      }, 1000);
      return () => clearInterval(timer);
   }, [duration]);

   const hours = Math.floor(timeLeft / 3600);
   const minutes = Math.floor((timeLeft % 3600) / 60);
   const seconds = timeLeft % 60;

   return (
      <span className="font-mono tabular-nums">
         {hours.toString().padStart(2, '0')}:
         {minutes.toString().padStart(2, '0')}:
         {seconds.toString().padStart(2, '0')}
      </span>
   );
};

const Reveal = ({ children, className = "", delay = 0 }: { children?: ReactNode, className?: string, delay?: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.1 });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={ref} 
      className={`transition-all duration-1000 ease-out transform ${isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-10 blur-sm'} ${className}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
};

const ParallaxText = ({ speed, children, className }: { speed: number, children?: ReactNode, className?: string }) => {
  const [offset, setOffset] = useState(0);
  
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
       if (!ticking) {
          window.requestAnimationFrame(() => {
             setOffset(window.pageYOffset * speed);
             ticking = false;
          });
          ticking = true;
       }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return (
    <span className={`inline-block transition-transform duration-75 ease-linear will-change-transform ${className}`} style={{ transform: `translateY(${offset}px)` }}>
      {children}
    </span>
  );
};

const ParallaxElement = ({ speed, children, className }: { speed: number, children?: ReactNode, className?: string }) => {
  const [offset, setOffset] = useState(0);
  
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
       if (!ticking) {
          window.requestAnimationFrame(() => {
             setOffset(window.pageYOffset * speed);
             ticking = false;
          });
          ticking = true;
       }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return (
    <div className={`will-change-transform transition-transform duration-100 ${className}`} style={{ transform: `translateY(${offset}px)` }}>
      {children}
    </div>
  );
};

export default LandingPage;
