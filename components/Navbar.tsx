
import React from 'react';
import { Home, ShoppingBag, Store, PlusCircle, MessageCircle, Gavel } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

interface NavbarProps {
  currentPage: string;
  setPage: (page: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, setPage }) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Routes where the main bottom navigation should be HIDDEN
  const hidePaths = ['/haggle/', '/chat/vendor/', '/sell', '/product/'];
  const shouldHide = hidePaths.some(path => location.pathname.includes(path));

  if (shouldHide) return null;

  const navItems = [
    { id: 'home', icon: Home, label: 'Home', path: '/' },
    { id: 'thrift', icon: Store, label: 'Thrift', path: '/thrift' },
    { id: 'sell', icon: PlusCircle, label: 'Sell', isSpecial: true, path: '/sell' },
    { id: 'auction', icon: Gavel, label: 'Auction', path: '/auction' },
    { id: 'chat', icon: MessageCircle, label: 'Chat', path: '/chat' },
  ];

  // Map route to ID with robust matching
  const activeId = location.pathname === '/' ? 'home' 
                 : location.pathname.startsWith('/thrift') ? 'thrift'
                 : location.pathname.startsWith('/sell') ? 'sell'
                 : location.pathname.startsWith('/auction') ? 'auction'
                 : location.pathname.startsWith('/chat') ? 'chat'
                 : 'home';

  const handleNav = (item: any) => {
    setPage(item.id);
    navigate(item.path);
  };

  return (
    <nav 
      style={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 100 }}
      className="pointer-events-none flex justify-center h-auto"
    >
       {/* Gradient Mask for smooth fade behind nav */}
       <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-gray-50/90 via-gray-50/0 to-transparent dark:from-[#050505]/90 dark:via-[#050505]/0 pointer-events-none" />

       {/* Inner Container */}
       <div className="w-full max-w-lg glass-panel border-t border-white/20 dark:border-white/10 rounded-t-3xl mx-0 mb-0 pointer-events-auto shadow-[0_-10px_40px_rgba(0,0,0,0.1)] dark:shadow-[0_-10px_40px_rgba(0,0,0,0.5)] backdrop-blur-2xl bg-white/80 dark:bg-black/80 relative pb-safe-bottom">
          
          {/* Subtle top light reflection */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-50" />

          <div className="flex justify-around items-end h-[68px] pb-3 px-2">
            {navItems.map((item) => {
               if (item.isSpecial) {
                 return (
                   <button
                     key={item.id}
                     onClick={() => handleNav(item)}
                     className="relative -top-6 group p-2 outline-none tap-highlight-transparent"
                   >
                      <div className="w-14 h-14 rounded-full flex items-center justify-center bg-[#050505] p-1 shadow-[0_4px_20px_rgba(255,0,255,0.4)] relative transition-transform duration-300 group-active:scale-95">
                         {/* Pulsing Glow Effect */}
                         <div className="absolute inset-0 rounded-full bg-neon-pink opacity-20 blur-md animate-pulse" />
                         
                         <div className="relative z-10 w-full h-full rounded-full bg-gradient-to-tr from-neon-pink to-purple-600 flex items-center justify-center text-white border-2 border-white/20 group-hover:scale-105 group-hover:shadow-[0_0_30px_#ff00ff] transition-all">
                            <PlusCircle size={28} />
                         </div>
                      </div>
                      <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] font-bold text-gray-500 group-hover:text-neon-pink transition-colors">
                        SELL
                      </span>
                   </button>
                 )
               }

               const isActive = activeId === item.id;

               return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item)}
                  className={`relative flex flex-col items-center justify-center w-full h-full transition-all duration-300 group outline-none tap-highlight-transparent ${
                    isActive ? 'text-neon-pink' : 'text-gray-400 dark:text-gray-500'
                  }`}
                >
                  {/* Active Indicator Dot */}
                  <div className={`absolute top-1 w-1 h-1 bg-neon-pink rounded-full transition-all duration-300 ${isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`} />

                  {/* Icon with glow effect */}
                  <div className={`relative transition-transform duration-300 ${isActive ? '-translate-y-1' : 'group-hover:-translate-y-1'}`}>
                     <item.icon
                        size={24}
                        className={`transition-all duration-300 ${isActive ? 'drop-shadow-[0_0_8px_rgba(255,0,255,0.6)]' : ''}`}
                        strokeWidth={isActive ? 2.5 : 2}
                     />
                  </div>
                  
                  <span className={`text-[9px] font-bold tracking-wide mt-1 transition-all duration-300 ${isActive ? 'text-neon-pink translate-y-0 opacity-100' : 'opacity-0 translate-y-2'}`}>
                    {item.label}
                  </span>
                </button>
               )
            })}
          </div>
       </div>
    </nav>
  );
};

export default Navbar;
