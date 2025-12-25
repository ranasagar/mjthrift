
import React, { useState, useEffect, useMemo } from 'react';
import { ArrowLeft, MessageCircle, CheckCircle, Package, Gamepad2, Gift, Search, SlidersHorizontal, ArrowDownUp, X } from 'lucide-react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import ProductCard from './ProductCard';
import VendorArcade from './VendorArcade';
import { Product, Vendor, VendorGame, GameReward } from '../types';
import { VENDOR_THEMES } from '../constants';

interface VendorProfileProps {
  setCurrentProduct: (p: Product) => void;
  vendors: Vendor[];
  products: Product[];
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  following: string[];
  toggleFollow: (id: string) => void;
  addToCart: (p: Product) => void;
  
  // Game Props
  vendorGames?: VendorGame[];
  userTokens?: number;
  onPlayArcade?: (gameId: string) => GameReward | null;
  isDarkMode?: boolean;
}

const VendorProfile: React.FC<VendorProfileProps> = ({ 
  setCurrentProduct, 
  vendors, 
  products, 
  wishlist, 
  toggleWishlist, 
  following, 
  toggleFollow, 
  addToCart,
  vendorGames = [],
  userTokens = 0,
  onPlayArcade,
  isDarkMode = true // Default to dark if not provided
}) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [showFloatingChat, setShowFloatingChat] = useState(false);
  const [activeTab, setActiveTab] = useState<'shop' | 'arcade'>('shop');
  const [selectedGame, setSelectedGame] = useState<VendorGame | null>(null);
  const [lastWin, setLastWin] = useState<GameReward | null | 'LOSS'>(null);
  const [currentBanner, setCurrentBanner] = useState(0);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<'NEW' | 'PRICE_ASC' | 'PRICE_DESC'>('NEW');

  const vendor = vendors.find((v: Vendor) => v.id === id);
  const vendorProducts = products.filter((p: Product) => p.vendor.id === id);
  const myGames = vendorGames.filter(g => g.vendorId === id);
  const isFollowing = following?.includes(id || '');

  // Get Theme Object (Fallback to neon-punk)
  const theme = VENDOR_THEMES[vendor?.themeColor || 'neon-punk'] || VENDOR_THEMES['neon-punk'];

  // Filter Logic
  const filteredProducts = useMemo(() => {
    let items = [...vendorProducts];

    // 1. Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      items = items.filter(p => 
        p.title.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        (p as any).category?.toLowerCase().includes(q)
      );
    }

    // 2. Sort
    if (sortBy === 'PRICE_ASC') {
      items.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'PRICE_DESC') {
      items.sort((a, b) => b.price - a.price);
    } else {
      // NEW (Default)
      items.sort((a, b) => b.id.localeCompare(a.id));
    }

    return items;
  }, [vendorProducts, searchQuery, sortBy]);

  // Handle Deep Linking for Game
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const gameId = params.get('game');
    
    if (gameId && myGames.length > 0) {
      const game = myGames.find(g => g.id === gameId);
      if (game) {
        setActiveTab('arcade');
        setSelectedGame(game);
      }
    }
  }, [location.search, myGames]);

  // Handle Banner Autoplay
  useEffect(() => {
    if (vendor?.banners && vendor.banners.length > 1) {
        const timer = setInterval(() => {
            setCurrentBanner(prev => (prev + 1) % (vendor.banners?.length || 1));
        }, 4000);
        return () => clearInterval(timer);
    }
  }, [vendor?.banners]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 250) {
        setShowFloatingChat(true);
      } else {
        setShowFloatingChat(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleBack = () => {
    if (window.history.state && window.history.state.idx > 0) {
        navigate(-1);
    } else {
        navigate('/thrift');
    }
  };
  
  const handlePlayGame = (gameId: string) => {
     if (onPlayArcade) {
        setLastWin(null); 
        const reward = onPlayArcade(gameId);
        // If reward is null, it means loss (or error, but assumed loss here)
        // We set to 'LOSS' to distinguish from initial null state
        setTimeout(() => setLastWin(reward || 'LOSS'), 0);
     }
  };

  const closeGame = () => {
    setSelectedGame(null);
    setLastWin(null);
    // Clear URL param to prevent stuck state
    navigate(location.pathname, { replace: true });
  };

  if (!vendor) return <div className="p-10 text-center text-white">Vendor not found</div>;
  if (vendor.isSuspended) return <div className="p-10 text-center text-red-500 font-bold border border-red-500 m-4 rounded-xl bg-red-900/10">🚫 This account has been suspended.</div>;

  // --- ADAPTIVE STYLES ---
  // If Dark Mode is OFF, we override the vendor's dark theme with a clean light theme,
  // but keep their brand color accents.
  const pageBg = isDarkMode ? theme.bg : 'bg-gray-50';
  const pageText = isDarkMode ? theme.text : 'text-gray-900';
  
  // For ProductCard, we only pass the theme if in Dark Mode. 
  // In Light Mode, we let ProductCard fallback to its default light styles.
  const cardThemeOverride = isDarkMode ? theme : undefined;

  return (
    <div className={`${pageBg} ${pageText} min-h-screen pb-24 relative transition-colors duration-500`}>
      <div className="h-48 w-full relative overflow-hidden group">
        {vendor.banners && vendor.banners.length > 0 ? (
            <>
                {vendor.banners.map((banner, index) => (
                    <img 
                        key={banner.id}
                        src={banner.image} 
                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${index === currentBanner ? 'opacity-100' : 'opacity-0'}`} 
                        alt="Store Banner" 
                    />
                ))}
                {/* Banner Indicators */}
                {vendor.banners.length > 1 && (
                    <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
                        {vendor.banners.map((_, i) => (
                            <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i === currentBanner ? 'w-4 bg-white' : 'w-1.5 bg-white/40'}`} />
                        ))}
                    </div>
                )}
            </>
        ) : (
            <img src={vendor.coverImage} className="w-full h-full object-cover" alt="Cover" />
        )}
        
        <div className={`absolute inset-0 bg-gradient-to-b from-transparent via-transparent ${isDarkMode ? `to-${theme.bg.replace('bg-', '')}` : 'to-gray-50'}`} />
        <button 
          onClick={handleBack} 
          className="absolute top-4 left-4 p-3 bg-black/40 rounded-full backdrop-blur z-20 text-white hover:bg-white/10 active:scale-95 transition-transform border border-white/10"
        >
          <ArrowLeft size={20} />
        </button>
      </div>

      <div className="px-4 -mt-10 relative z-10">
         <div className="flex justify-between items-end mb-4">
           <div className={`p-1 rounded-full bg-gradient-to-tr ${theme.gradient}`}>
             <img src={vendor.avatar} className={`w-24 h-24 rounded-full object-cover ${isDarkMode ? 'border-4 border-black' : 'border-4 border-white'}`} alt="Avatar" />
           </div>
           <div className="flex gap-2">
             <button 
                onClick={() => navigate(`/chat/vendor/${vendor.id}`)}
                className={`px-4 py-2 rounded-xl font-bold text-sm border transition-all flex items-center gap-2 ${
                   isDarkMode 
                   ? 'bg-white/10 border-white/10 hover:bg-white/20 text-white' 
                   : 'bg-white border-gray-200 hover:bg-gray-100 text-gray-900 shadow-sm'
                }`}
             >
                <MessageCircle size={16} /> Chat
             </button>
             <button 
               onClick={() => toggleFollow(vendor.id)}
               className={`px-6 py-2 rounded-xl font-bold text-sm transition-all shadow-lg ${
                  isFollowing 
                    ? (isDarkMode ? 'bg-white/10 border border-white/10' : 'bg-gray-200 border border-gray-300 text-gray-600') 
                    : `${theme.button} hover:scale-105`
               }`}
             >
               {isFollowing ? 'Following' : 'Follow +'}
             </button>
           </div>
         </div>

         <div className="mb-6">
            <h1 className="text-2xl font-bold flex items-center gap-1">
               {vendor.name} 
               {vendor.verified && <span className={theme.accent}><CheckCircle size={16} fill="currentColor" className={isDarkMode ? "text-black" : "text-white"}/></span>}
            </h1>
            <p className="opacity-60 text-sm mb-2">{vendor.handle}</p>
            <p className="text-sm opacity-80 mb-4 leading-relaxed">{vendor.bio}</p>
            
            <div className="flex gap-4">
               <div className="text-center">
                  <span className="block font-bold text-lg">{vendor.followers.toLocaleString()}</span>
                  <span className="text-[10px] opacity-60 uppercase tracking-widest">Followers</span>
               </div>
               <div className="text-center">
                  <span className="block font-bold text-lg">{vendor.rating} ★</span>
                  <span className="text-[10px] opacity-60 uppercase tracking-widest">Rating</span>
               </div>
               {myGames.length > 0 && (
                 <div className={`text-center ${theme.accent} cursor-pointer`} onClick={() => setActiveTab('arcade')}>
                    <span className="block font-bold text-lg animate-pulse">{myGames.length}</span>
                    <span className="text-[10px] uppercase tracking-widest">Live Games</span>
                 </div>
               )}
            </div>
         </div>
         
         {/* Tabs */}
         <div className={`flex gap-6 border-b mb-6 ${isDarkMode ? 'border-white/10' : 'border-gray-200'}`}>
            <button 
               onClick={() => setActiveTab('shop')}
               className={`pb-3 text-sm font-bold flex items-center gap-2 transition-colors ${activeTab === 'shop' ? `border-b-2 ${theme.border}` : 'opacity-50'}`}
            >
               <Package size={16} /> Shop ({vendorProducts.length})
            </button>
            {myGames.length > 0 && (
               <button 
                  onClick={() => setActiveTab('arcade')}
                  className={`pb-3 text-sm font-bold flex items-center gap-2 transition-colors ${activeTab === 'arcade' ? `border-b-2 ${theme.border} ${theme.accent}` : 'opacity-50'}`}
               >
                  <Gamepad2 size={16} /> Arcade Zone
               </button>
            )}
         </div>
      </div>

      <div className="px-4">
        {activeTab === 'shop' ? (
           <div className="space-y-4">
              {/* Search & Filter Bar */}
              <div className="flex gap-2 mb-2">
                 <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input 
                       value={searchQuery}
                       onChange={(e) => setSearchQuery(e.target.value)}
                       placeholder={`Search ${vendor.name}...`}
                       className={`w-full ${isDarkMode ? 'bg-white/5 border-white/10 text-white placeholder-gray-500' : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400'} border rounded-xl pl-9 pr-8 py-2.5 text-sm focus:border-neon-pink outline-none transition-all`}
                    />
                    {searchQuery && (
                       <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
                          <X size={14}/>
                       </button>
                    )}
                 </div>
                 <button 
                    onClick={() => setShowFilters(!showFilters)}
                    className={`p-2.5 rounded-xl border transition-all ${showFilters ? 'bg-neon-pink text-black border-neon-pink' : isDarkMode ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-gray-200 text-gray-600'}`}
                 >
                    <SlidersHorizontal size={18} />
                 </button>
              </div>

              {/* Filter Options */}
              {showFilters && (
                 <div className={`p-4 rounded-xl border mb-4 animate-in slide-in-from-top-2 ${isDarkMode ? 'bg-white/5 border-white/10' : 'bg-white border-gray-200'}`}>
                    <label className={`text-xs font-bold uppercase block mb-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Sort By</label>
                    <div className="flex gap-2">
                       {[
                          { id: 'NEW', label: 'Newest' },
                          { id: 'PRICE_ASC', label: 'Price Low' },
                          { id: 'PRICE_DESC', label: 'Price High' },
                       ].map(opt => (
                          <button 
                             key={opt.id}
                             onClick={() => setSortBy(opt.id as any)}
                             className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-all flex items-center justify-center gap-1 ${
                                sortBy === opt.id 
                                ? 'bg-neon-blue/10 border-neon-blue text-neon-blue' 
                                : isDarkMode ? 'bg-black/20 border-white/10 text-gray-400' : 'bg-gray-50 border-gray-200 text-gray-600'
                             }`}
                          >
                             {opt.id.includes('PRICE') ? <ArrowDownUp size={12}/> : null} {opt.label}
                          </button>
                       ))}
                    </div>
                 </div>
              )}

              {/* Product Grid */}
              {filteredProducts.length === 0 ? (
                 <div className={`text-center py-20 rounded-xl border border-dashed ${isDarkMode ? 'border-white/10 text-gray-500' : 'border-gray-200 text-gray-400'}`}>
                    <Search size={32} className="mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No items match your search.</p>
                 </div>
              ) : (
                 <div className="grid grid-cols-2 gap-4">
                    {filteredProducts.map((p: Product) => (
                       <ProductCard 
                         key={p.id} 
                         product={p} 
                         onClick={() => { setCurrentProduct(p); navigate(`/product/${p.id}`); }} 
                         isWishlisted={wishlist.includes(p.id)}
                         onToggleWishlist={(e) => { e.stopPropagation(); toggleWishlist(p.id); }}
                         onAddToCart={(e) => { e.stopPropagation(); addToCart(p); }}
                         theme={cardThemeOverride} // Conditionally pass theme
                       />
                    ))}
                 </div>
              )}
           </div>
        ) : (
           <div className="space-y-4 animate-in slide-in-from-right duration-300">
              <div className={`p-4 rounded-xl bg-gradient-to-r ${theme.gradient} bg-opacity-20 border ${isDarkMode ? theme.cardBorder : 'border-gray-200'} flex items-center gap-3`}>
                 <Gift className="text-white" size={24} />
                 <div className="text-white">
                    <h3 className="font-bold">Win Exclusive Prizes!</h3>
                    <p className="text-xs opacity-90">Use your Milijuli Tokens (MT) to play games.</p>
                 </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 {myGames.map(game => {
                    const hasStock = game.rewards.some(r => r.stock > 0);
                    return (
                        <div key={game.id} className={`group relative overflow-hidden rounded-2xl ${isDarkMode ? theme.cardBg : 'bg-white'} border ${isDarkMode ? theme.cardBorder : 'border-gray-200'} hover:border-opacity-100 transition-all cursor-pointer shadow-sm`}>
                           {/* Hover Glow */}
                           <div className={`absolute inset-0 bg-gradient-to-br ${theme.gradient} opacity-0 group-hover:opacity-10 transition-opacity`} />
                           
                           <div className="p-5 flex flex-col items-center text-center">
                              <div className={`w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg ${theme.accent}`}>
                                 <Gamepad2 size={32} />
                              </div>
                              <h3 className="text-lg font-bold mb-1">{game.title}</h3>
                              <p className="text-xs opacity-60 mb-4 line-clamp-2">{game.description}</p>
                              
                              <div className="flex flex-wrap justify-center gap-2 mb-6">
                                 {game.rewards.slice(0, 2).map((r, i) => (
                                    <span key={i} className={`text-[10px] px-2 py-1 rounded border ${isDarkMode ? 'bg-white/5 border-white/5 text-gray-400' : 'bg-gray-100 border-gray-200 text-gray-600'}`}>
                                       Win {r.value}
                                    </span>
                                 ))}
                              </div>

                              <button 
                                 onClick={() => { if(hasStock) { setLastWin(null); setSelectedGame(game); } }}
                                 disabled={!hasStock}
                                 className={`w-full py-3 font-bold rounded-xl transition-colors ${!hasStock ? 'bg-gray-800 text-gray-500 cursor-not-allowed' : theme.button}`}
                              >
                                 {hasStock ? `Play (${game.entryCost} MT)` : 'Sold Out'}
                              </button>
                           </div>
                        </div>
                    );
                 })}
              </div>
           </div>
        )}
      </div>

      {selectedGame && (
         <VendorArcade 
            game={selectedGame} 
            userTokens={userTokens} 
            onClose={closeGame} 
            onPlay={handlePlayGame}
            lastWin={lastWin as any}
         />
      )}

      {/* FLOATING CHAT */}
      <div 
        className={`fixed bottom-24 right-6 z-40 transition-all duration-500 cubic-bezier(0.175, 0.885, 0.32, 1.275) ${
          showFloatingChat 
            ? 'translate-y-0 opacity-100 rotate-0' 
            : 'translate-y-20 opacity-0 rotate-45 pointer-events-none'
        }`}
      >
        <button
          onClick={() => navigate(`/chat/vendor/${vendor.id}`)}
          className={`p-4 ${theme.button} rounded-full shadow-lg border-2 border-white hover:scale-110 active:scale-95 transition-transform flex items-center gap-2 group`}
        >
           <MessageCircle size={24} fill="currentColor" className="group-hover:animate-bounce-fast"/>
           <span className="font-bold text-xs pr-1 hidden group-hover:inline-block animate-in slide-in-from-right w-0 group-hover:w-auto overflow-hidden transition-all whitespace-nowrap">Chat</span>
        </button>
      </div>

    </div>
  );
};

export default VendorProfile;
