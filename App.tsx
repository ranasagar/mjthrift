
import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, Bell, Filter, Grid, MapPin, 
  Send, Gamepad2, CreditCard, Share2, 
  TrendingUp, Package, DollarSign, Camera, 
  Palette, Edit3, Gavel, Timer, CheckCircle, UserPlus,
  ArrowLeft, Trash2, ShoppingBag, X, User, Crown,
  LogOut, Heart, Clock, Settings, PlusCircle, Shield, Zap, 
  ToggleLeft, ToggleRight, Moon, Smartphone, Lock, ClipboardCheck,
  MessageCircle, Activity, Store, Minus, Plus, Download, FileText, Gift,
  Ticket, Sparkles, GraduationCap, ChevronRight
} from 'lucide-react';
import { HashRouter, Routes, Route, useNavigate, useLocation, useParams, Navigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import ProductDetail from './components/ProductDetail';
import HaggleGame from './components/HaggleGame';
import PaymentModal from './components/PaymentModal';
import BrandGuide from './components/BrandGuide';
import Auth from './components/Auth';
import SellItem from './components/SellItem';
import HeroCarousel from './components/HeroCarousel';
import AdminPanel from './components/AdminPanel';
import VendorDashboard from './components/VendorDashboard';
import SplashScreen from './components/SplashScreen'; 
import ToastContainer from './components/Toast';
import VendorApplication from './components/VendorApplication';
import ChatList from './components/ChatList';
import ThriftFeed from './components/ThriftFeed';
import AuctionFeed from './components/AuctionFeed';
import DirectChat from './components/DirectChat';
import VendorProfile from './components/VendorProfile';
import ReceiptModal from './components/ReceiptModal';
import CartPage from './components/CartPage';
import HaggleChat from './components/HaggleChat';
import UserProfile from './components/UserProfile';
import TokenTopUpModal from './components/TokenTopUpModal'; 
import LandingPage from './components/LandingPage'; 
import { VENDOR_THEMES } from './constants';
import { Product, Message, MessageSender, HaggleGameType, ChartData, ProductType, Vendor, Notification, Order, Bid, Toast, ToastType, VendorApplication as VendorAppType, AdminMessage, VendorStatus, CartItem, VendorGame, GameReward, UserReward, Transaction, TransactionType, HeroSlide, Campaign } from './types';
import { generateHaggleResponse } from './services/geminiService';
import { StorageService, STORAGE_KEYS } from './services/storage';

// --- Scroll Restoration Component ---
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Force scroll to top instantly to prevent layout jumpiness
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant'
    });
  }, [pathname]);

  return null;
};

// --- Redirect Handler Component ---
// This handles the post-login redirect logic inside the Router context
const RedirectHandler = ({ targetId, products, setCurrentProduct, onClearRedirect }: any) => {
  const navigate = useNavigate();
  const hasRedirected = useRef(false);

  useEffect(() => {
    if (targetId && !hasRedirected.current && products.length > 0) {
      const product = products.find((p: Product) => p.id === targetId);
      if (product) {
        setCurrentProduct(product);
        navigate(`/product/${targetId}`);
        hasRedirected.current = true;
        onClearRedirect();
      }
    }
  }, [targetId, products, navigate, setCurrentProduct, onClearRedirect]);

  return null;
};

// --- Components ---

// 0. SEARCH OVERLAY
const SearchOverlay = ({ isOpen, onClose, onProductClick, products }: { isOpen: boolean, onClose: () => void, onProductClick: (p: Product) => void, products: Product[] }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);

  useEffect(() => {
    if (query.trim() === '') {
      setResults([]);
      return;
    }
    const lowerQ = query.toLowerCase();
    const filtered = products.filter(p => 
      !p.vendor.isSuspended && 
      (p.title.toLowerCase().includes(lowerQ) || 
      p.vendor.name.toLowerCase().includes(lowerQ))
    );
    setResults(filtered);
  }, [query, products]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-black/95 dark:bg-black/95 bg-white/95 backdrop-blur-xl animate-in fade-in duration-200 flex items-start justify-center pt-safe-top">
      <div className="w-full max-w-2xl p-4">
        <div className="flex items-center gap-3 mb-6">
           <div className="relative flex-1">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
             <input 
               autoFocus
               value={query}
               onChange={(e) => setQuery(e.target.value)}
               placeholder="Search sneakers, vintage..."
               className="w-full bg-gray-100 dark:bg-white/10 border border-gray-200 dark:border-white/10 rounded-full pl-12 pr-4 py-3 text-gray-900 dark:text-white focus:border-neon-pink outline-none transition-all focus:bg-white/10"
             />
           </div>
           <button onClick={onClose} className="text-gray-900 dark:text-white p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full">
             <X size={24} />
           </button>
        </div>

        {query === '' ? (
          <div>
            <h3 className="text-xs font-bold text-gray-500 uppercase mb-4">Trending Now</h3>
            <div className="flex flex-wrap gap-2">
              {['#NorthFace', '#Y2K', '#Jordan1', '#VintageCams'].map(tag => (
                <button key={tag} onClick={() => setQuery(tag.replace('#', ''))} className="px-4 py-2 bg-gray-100 dark:bg-white/5 rounded-lg text-sm text-neon-blue border border-gray-200 dark:border-white/5 hover:border-neon-blue transition-colors">
                  {tag}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4 overflow-y-auto max-h-[80vh]">
            <h3 className="text-xs font-bold text-gray-500 uppercase">Results ({results.length})</h3>
            {results.map(product => (
              <div 
                key={product.id} 
                onClick={() => { onProductClick(product); onClose(); }}
                className="flex gap-3 p-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 active:bg-gray-100 dark:active:bg-white/10 transition-colors cursor-pointer hover:bg-gray-100 dark:hover:bg-white/10 group"
              >
                <img src={product.image} className="w-12 h-12 rounded-lg object-cover group-hover:scale-105 transition-transform" />
                <div>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">{product.title}</p>
                  <p className="text-xs text-neon-pink">Rs. {product.price.toLocaleString()}</p>
                </div>
              </div>
            ))}
            {results.length === 0 && (
              <div className="text-center text-gray-500 mt-10">No results found 😢</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// Wrapper for SearchOverlay to provide navigation context
const SearchOverlayWithNavigation = ({ isOpen, onClose, products, setCurrentProduct }: { 
  isOpen: boolean; 
  onClose: () => void; 
  products: Product[]; 
  setCurrentProduct: (p: Product) => void; 
}) => {
  const navigate = useNavigate();
  return (
    <SearchOverlay 
      isOpen={isOpen} 
      onClose={onClose} 
      products={products} 
      onProductClick={(p) => { 
        setCurrentProduct(p); 
        navigate(`/product/${p.id}`); 
      }} 
    />
  );
};

const NotificationPanel = ({ isOpen, onClose, notifications }: { isOpen: boolean, onClose: () => void, notifications: Notification[] }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div 
        onClick={(e) => e.stopPropagation()}
        className="absolute top-0 right-0 h-full w-80 sm:w-96 bg-white dark:bg-[#111] border-l border-gray-200 dark:border-white/10 p-4 shadow-2xl animate-in slide-in-from-right duration-300 overflow-y-auto pt-safe-top"
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Bell size={18} className="text-neon-pink" /> Notifications
          </h2>
          <button onClick={onClose}><X size={20} className="text-gray-400" /></button>
        </div>

        <div className="space-y-3">
          {notifications.map(notif => (
            <div key={notif.id} className={`p-3 rounded-xl border ${notif.read ? 'bg-gray-50 dark:bg-white/5 border-gray-100 dark:border-white/5' : 'bg-neon-pink/10 border-neon-pink/30'} relative hover:bg-gray-100 dark:hover:bg-white/10 transition-colors`}>
              {!notif.read && <div className="absolute top-3 right-3 w-2 h-2 bg-neon-pink rounded-full animate-pulse" />}
              <div className="flex gap-3">
                <div className={`mt-1 p-1.5 rounded-full h-fit ${notif.type === 'BID' ? 'bg-red-500/20 text-red-500' : notif.type === 'ORDER' ? 'bg-green-500/20 text-green-500' : 'bg-blue-500/20 text-blue-500'}`}>
                   {notif.type === 'BID' ? <Gavel size={12}/> : notif.type === 'ORDER' ? <Package size={12}/> : <CheckCircle size={12}/>}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white">{notif.title}</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-snug my-1">{notif.message}</p>
                  <span className="text-[10px] text-gray-400 dark:text-gray-600">{notif.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Home = ({ setCurrentProduct, onSearchOpen, onNotificationOpen, products, vendors, wishlist, toggleWishlist, cartCount, addToCart, notificationsCount, games, userMT, onOpenTopUp, heroSlides, campaigns, onCampaignClick }: any) => {
  const navigate = useNavigate();
  const thriftProducts = products.filter((p: Product) => p.type === ProductType.THRIFT);
  const auctionProducts = products.filter((p: Product) => p.type === ProductType.AUCTION);

  // --- Campaign Injection Logic ---
  // Get active FEED campaigns
  const activeAds = campaigns.filter((c: Campaign) => c.status === 'ACTIVE' && c.placement === 'FEED');
  
  // Transform Campaigns into Product-like objects for display
  const adProducts = activeAds.map((ad: Campaign) => {
     const realProduct = products.find((p: Product) => p.id === ad.productId);
     if (!realProduct) return null;
     
     return {
        ...realProduct,
        isAd: true,
        campaignId: ad.id,
        // Override with campaign specific title/image if needed, currently using product data
     };
  }).filter(Boolean);

  // Mix ads into fresh drops
  // Strategy: Put 2 ads at the start, then mix rest every 5 items
  const mixedFeed = [...adProducts.slice(0, 2), ...thriftProducts.slice(0, 8)];

  return (
    <div className="pb-32 pt-safe-top min-h-screen bg-gray-50 dark:bg-[#050505] max-w-7xl mx-auto transition-colors duration-300">
       {/* Header */}
       <div className="px-4 py-4 flex items-center justify-between sticky top-0 z-40 bg-white/80 dark:bg-black/70 backdrop-blur-xl border-b border-gray-200 dark:border-white/5 transition-colors duration-300">
          <div className="flex items-center gap-2">
             <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-neon-pink to-blue-500 p-[2px] cursor-pointer hover:scale-105 transition-transform">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" className="w-full h-full rounded-full border border-white dark:border-black object-cover" onClick={() => navigate('/profile')}/>
             </div>
             <div>
                <h1 className="text-xl font-black text-gray-900 dark:text-white neon-text leading-none tracking-tight">Milijuli.</h1>
                <p 
                  onClick={onOpenTopUp}
                  className="text-[10px] text-gray-500 dark:text-gray-400 tracking-widest uppercase flex items-center gap-1 cursor-pointer hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                   <span className="w-1.5 h-1.5 rounded-full bg-neon-green inline-block shadow-[0_0_5px_#39ff14]"></span>
                   {userMT.toLocaleString()} MT <span className="text-[8px] bg-gray-200 dark:bg-white/10 px-1 rounded ml-1">+</span>
                </p>
             </div>
          </div>
          <div className="flex gap-3">
             <button onClick={onSearchOpen} className="p-2.5 bg-gray-100 dark:bg-white/5 rounded-full text-gray-600 dark:text-white hover:bg-gray-200 dark:hover:bg-white/15 transition-colors"><Search size={20}/></button>
             <button onClick={onNotificationOpen} className="p-2.5 bg-gray-100 dark:bg-white/5 rounded-full text-gray-600 dark:text-white hover:bg-gray-200 dark:hover:bg-white/15 transition-colors relative">
                <Bell size={20}/>
                {notificationsCount > 0 && <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full animate-ping"></span>}
                {notificationsCount > 0 && <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full"></span>}
             </button>
             <button onClick={() => navigate('/cart')} className="p-2.5 bg-gray-100 dark:bg-white/5 rounded-full text-gray-600 dark:text-white hover:bg-gray-200 dark:hover:bg-white/15 transition-colors relative">
                <ShoppingBag size={20}/>
                {cartCount > 0 && <span className="absolute -top-1 -right-1 w-4 h-4 bg-neon-pink rounded-full text-[9px] font-bold text-black flex items-center justify-center border border-black">{cartCount}</span>}
             </button>
          </div>
       </div>

       <div className="px-4 mt-6 space-y-10">
          {/* 1. HERO CAROUSEL */}
          <HeroCarousel slides={heroSlides} />

          {/* 2. EXPLORE SHOPS (New) */}
          <div>
            <div className="flex justify-between items-end mb-4">
               <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2"><Store className="text-blue-500" size={22} /> Explore Shops</h2>
               <button onClick={() => navigate('/thrift')} className="text-xs text-blue-500 font-bold hover:underline">View Directory</button>
            </div>
            <div className="flex gap-5 overflow-x-auto hide-scrollbar -mx-4 px-4 pb-2">
               {vendors.slice(0, 5).map((vendor: Vendor) => {
                  const theme = VENDOR_THEMES[vendor.themeColor] || VENDOR_THEMES['neon-punk'];
                  return (
                     <div 
                        key={vendor.id} 
                        onClick={() => navigate(`/shop/${vendor.id}`)}
                        className="flex flex-col items-center gap-2 cursor-pointer group min-w-[72px]"
                     >
                        <div className={`p-[3px] rounded-full bg-gradient-to-tr ${theme.gradient} group-hover:scale-105 transition-transform shadow-lg`}>
                           <img src={vendor.avatar} className="w-16 h-16 rounded-full border-2 border-white dark:border-black object-cover" />
                        </div>
                        <span className="text-[10px] font-bold text-gray-700 dark:text-white text-center w-full truncate px-1 group-hover:text-neon-blue transition-colors">{vendor.name}</span>
                     </div>
                  );
               })}
            </div>
          </div>

          {/* 3. ARCADE ZONE (Games) */}
          {games && games.length > 0 && (
             <div>
                <div className="flex justify-between items-end mb-4">
                   <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2"><Gamepad2 className="text-purple-500" size={22} /> Arcade Zone</h2>
                   <span className="text-[10px] text-gray-500 dark:text-gray-400 bg-purple-500/10 px-2 py-1 rounded border border-purple-500/20">Win Coupons</span>
                </div>
                <div className="flex gap-4 overflow-x-auto hide-scrollbar -mx-4 px-4 pb-4">
                   {games.map((game: VendorGame) => (
                      <div 
                         key={game.id} 
                         onClick={() => navigate(`/shop/${game.vendorId}?game=${game.id}`)}
                         className="min-w-[220px] bg-white dark:bg-[#111] rounded-2xl overflow-hidden border border-gray-200 dark:border-purple-500/30 group cursor-pointer hover:border-purple-500 transition-colors shadow-lg hover:shadow-purple-500/20"
                      >
                         <div className="h-28 relative bg-gradient-to-br from-purple-100 dark:from-purple-900/50 to-white dark:to-black">
                             <div className="absolute inset-0 flex items-center justify-center">
                                <Gamepad2 size={40} className="text-purple-500 dark:text-purple-400 opacity-80 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300"/>
                             </div>
                             <div className="absolute top-2 right-2 px-2 py-1 bg-white/80 dark:bg-black/60 rounded-lg text-[10px] font-bold text-gray-900 dark:text-white border border-gray-200 dark:border-white/10 backdrop-blur-sm">
                                {game.entryCost} MT
                             </div>
                         </div>
                         <div className="p-4 relative">
                            <div className="absolute -top-3 left-3 bg-neon-pink text-black text-[10px] font-bold px-2 py-0.5 rounded shadow-sm">
                               NEW
                            </div>
                            <h3 className="text-sm font-bold text-gray-900 dark:text-white line-clamp-1 mt-1">{game.title}</h3>
                            <p className="text-xs text-purple-500 dark:text-purple-400 mb-3">Win {game.rewards[0]?.value || 'Rewards'} + more</p>
                            <button className="w-full py-2 rounded-lg bg-gray-100 dark:bg-white/10 text-xs font-bold text-gray-900 dark:text-white group-hover:bg-purple-600 group-hover:text-white transition-colors">
                               Play Now
                            </button>
                         </div>
                      </div>
                   ))}
                </div>
             </div>
          )}
          
          {/* 4. AUCTION ARENA */}
          <div className="pb-2">
             <div className="flex justify-between items-end mb-4">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2"><Gavel className="text-red-500" size={22} /> Auction Arena</h2>
                <button onClick={() => navigate('/auction')} className="text-xs text-red-500 font-bold flex items-center gap-1 hover:bg-red-500/10 px-2 py-1 rounded transition-colors"><span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"/> Live Now</button>
             </div>
             <div className="space-y-4">
                {auctionProducts.slice(0, 2).map((p: any) => (
                   <div 
                     key={p.id} 
                     onClick={() => { setCurrentProduct(p); navigate(`/product/${p.id}`); }}
                     className="bg-white dark:bg-[#111] border border-gray-200 dark:border-white/10 rounded-2xl overflow-hidden cursor-pointer group flex h-36 shadow-lg hover:shadow-xl hover:border-red-500/30 transition-all"
                   >
                      <div className="w-36 relative overflow-hidden">
                         <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                         <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-[9px] font-bold text-white border border-white/10 flex items-center gap-1">
                            <Clock size={10} className="text-red-500" /> 2h left
                         </div>
                      </div>
                      <div className="p-4 flex-1 flex flex-col justify-between">
                         <div>
                            <h3 className="font-bold text-gray-900 dark:text-white line-clamp-1 text-base">{p.title}</h3>
                            <p className="text-xs text-gray-500">Current Bid</p>
                            <p className="text-xl font-black text-red-500 tracking-tight">Rs. {p.currentBid}</p>
                         </div>
                         <div className="flex justify-between items-end">
                            <span className="text-[10px] text-gray-400 font-mono bg-gray-100 dark:bg-white/5 px-2 py-1 rounded">{p.bids} Bids</span>
                            <button className="px-5 py-2 bg-gray-900 dark:bg-white text-white dark:text-black text-xs font-bold rounded-xl hover:bg-neon-pink dark:hover:bg-neon-pink hover:text-black transition-colors shadow-lg">Bid</button>
                         </div>
                      </div>
                   </div>
                ))}
             </div>
          </div>

          {/* STUDENT PROMO BANNER (NEW) */}
          <div className="relative rounded-3xl overflow-hidden cursor-pointer group" onClick={() => navigate('/become-vendor')}>
             <div className="absolute inset-0 bg-gradient-to-r from-indigo-900 to-purple-900"></div>
             <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1200')] opacity-30 mix-blend-overlay bg-cover bg-center transition-transform duration-700 group-hover:scale-105"></div>
             
             <div className="relative z-10 p-8 flex flex-col items-center text-center">
                <div className="p-3 bg-white/10 backdrop-blur-md rounded-full mb-4 border border-white/20 animate-bounce">
                   <GraduationCap size={32} className="text-neon-green" />
                </div>
                <h3 className="text-3xl font-black text-white mb-2 tracking-tight">
                   STUDENT <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-green to-teal-400">POWER</span>
                </h3>
                <p className="text-indigo-200 mb-6 max-w-xs text-sm">
                   Have a Student ID? Start your shop with <strong>0% Fees</strong> and free premium tools.
                </p>
                <button className="px-8 py-3 bg-white text-indigo-900 font-bold rounded-xl shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:scale-105 transition-transform flex items-center gap-2">
                   Apply with Student ID <ChevronRight size={16}/>
                </button>
             </div>
          </div>

          {/* 5. FRESH DROPS */}
          <div>
            <div className="flex justify-between items-end mb-4">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2"><Sparkles className="text-neon-green" size={22} /> Fresh Drops</h2>
              <button onClick={() => navigate('/thrift')} className="text-xs text-neon-pink font-bold hover:underline">View All</button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {mixedFeed.map((p: any) => (
                  <ProductCard 
                    key={p.isAd ? `ad-${p.id}` : p.id} // Ensure unique keys for mixed list
                    product={p}
                    onClick={() => { 
                       if(p.isAd) onCampaignClick(p.campaignId);
                       setCurrentProduct(p); 
                       navigate(`/product/${p.id}`); 
                    }}
                    isWishlisted={wishlist.includes(p.id)}
                    onToggleWishlist={(e) => { e.stopPropagation(); toggleWishlist(p.id); }}
                    onAddToCart={(e) => { e.stopPropagation(); addToCart(p); }}
                  />
              ))}
            </div>
          </div>

          {/* 6. GOLD BANNER */}
          <div className="p-8 rounded-3xl bg-gradient-to-r from-purple-900 to-black border border-white/10 relative overflow-hidden mb-8 shadow-2xl">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30" />
             <div className="relative z-10">
                <h3 className="text-2xl font-black text-white mb-2 italic">MILIJULI <span className="text-yellow-400">GOLD</span></h3>
                <p className="text-sm text-gray-300 mb-6 max-w-[70%] leading-relaxed">Upgrade for 0% fees, exclusive drops, and that shiny verified badge.</p>
                <button onClick={() => navigate('/gold')} className="px-6 py-3 bg-white text-black font-bold rounded-xl text-sm hover:scale-105 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.3)]">Get Gold Access</button>
             </div>
             <div className="absolute -right-6 -bottom-6 text-yellow-500 opacity-20 rotate-12">
                <Crown size={140} />
             </div>
          </div>
       </div>
    </div>
  );
};

const App = () => {
  const [appState, setAppState] = useState<'SPLASH' | 'LANDING' | 'AUTH' | 'APP'>('SPLASH');
  const [userRole, setUserRole] = useState<'USER' | 'VENDOR' | 'ADMIN'>('USER');
  const [isDarkMode, setIsDarkMode] = useState(true);
  
  // Navigation & Redirect State
  const [pendingRedirectId, setPendingRedirectId] = useState<string | null>(null);
  
  // Data States
  const [products, setProducts] = useState<Product[]>([]);
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [userMT, setUserMT] = useState(0);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [games, setGames] = useState<VendorGame[]>([]);
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [applications, setApplications] = useState<VendorAppType[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);
  
  // UI States
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isTopUpOpen, setIsTopUpOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Product | null>(null);
  const [activePage, setActivePage] = useState('home');

  // Initialization
  useEffect(() => {
    StorageService.init();
    setProducts(StorageService.getProducts());
    
    // Vendor Logic: Check for expired Student Vendors
    const rawVendors = StorageService.getVendors();
    const now = new Date();
    const updatedVendors = rawVendors.map(v => {
        // If isStudent, has Expiry, Is Expired, and NOT already suspended
        if (v.isStudent && v.studentIdExpiry && new Date(v.studentIdExpiry) < now && !v.isSuspended) {
            console.log(`Auto-suspending vendor ${v.name} due to expired ID.`);
            return { ...v, isSuspended: true, status: VendorStatus.OFFLINE, bio: `[SUSPENDED: ID EXPIRED] ${v.bio || ''}` };
        }
        return v;
    });
    setVendors(updatedVendors);

    setOrders(StorageService.getOrders());
    setUserMT(StorageService.getUserMT());
    setGames(StorageService.getGames());
    setHeroSlides(StorageService.getHeroSlides());
    setCampaigns(StorageService.getCampaigns());
    setNotifications(StorageService.getData(STORAGE_KEYS.NOTIFICATIONS, []));
    setTransactions(StorageService.getTransactions());
    setCart(StorageService.getData(STORAGE_KEYS.CART, []));
    setWishlist(StorageService.getData(STORAGE_KEYS.WISHLIST, []));
    
    // Check dark mode pref
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
        setIsDarkMode(false);
    }
  }, []);

  // Dark Mode Effect
  useEffect(() => {
    if (isDarkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [isDarkMode]);

  const addToast = (message: string, type: ToastType) => {
    const newToast = { id: Date.now().toString(), message, type };
    setToasts(prev => [...prev, newToast]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Handlers
  const handleLaunchApp = (productId?: string) => {
    setAppState('AUTH');
    if (productId) {
      setPendingRedirectId(productId);
    }
  };

  const handleLogin = (role: 'USER' | 'VENDOR' | 'ADMIN') => {
    setUserRole(role);
    setAppState('APP');
    // Ensure we start at home if no specific deep link logic exists
    if (!pendingRedirectId) {
        window.location.hash = '/'; 
    }
    addToast(`Welcome back, ${role === 'ADMIN' ? 'Admin' : role === 'VENDOR' ? 'Vendor' : 'User'}!`, 'SUCCESS');
  };

  const handleLogout = () => {
    setAppState('AUTH');
    setPendingRedirectId(null);
    addToast('Logged out successfully', 'INFO');
  };

  const toggleWishlist = (id: string) => {
    const newWishlist = wishlist.includes(id) 
      ? wishlist.filter(pid => pid !== id) 
      : [...wishlist, id];
    setWishlist(newWishlist);
    StorageService.saveData(STORAGE_KEYS.WISHLIST, newWishlist);
    addToast(wishlist.includes(id) ? 'Removed from wishlist' : 'Added to wishlist', 'INFO');
  };

  const addToCart = (product: Product, discount = 0) => {
    const newCart = [...cart];
    const existing = newCart.find(i => i.id === product.id);
    if (existing) existing.quantity += 1;
    else newCart.push({ ...product, quantity: 1, discount });
    setCart(newCart);
    StorageService.saveData(STORAGE_KEYS.CART, newCart);
    addToast('Added to bag', 'SUCCESS');
  };

  const handleTopUp = (amount: number) => {
    const newBal = StorageService.updateUserMT(amount);
    setUserMT(newBal);
    setIsTopUpOpen(false);
    addToast(`Recharged ${amount} MT!`, 'SUCCESS');
  };

  if (appState === 'SPLASH') return <SplashScreen onFinish={() => setAppState('LANDING')} />;
  if (appState === 'LANDING') return <LandingPage onLaunchApp={handleLaunchApp} isDarkMode={isDarkMode} toggleDarkMode={() => setIsDarkMode(!isDarkMode)} />;
  if (appState === 'AUTH') return <Auth onLogin={handleLogin} isDarkMode={isDarkMode} toggleDarkMode={() => setIsDarkMode(!isDarkMode)} />;

  return (
    <HashRouter>
       {/* Removed transition-colors from here to avoid fixed position stacking context issues */}
       <div className={`min-h-screen ${isDarkMode ? 'dark' : ''} bg-gray-50 dark:bg-[#050505] text-gray-900 dark:text-white`}>
          <ScrollToTop />
          <RedirectHandler 
             targetId={pendingRedirectId} 
             products={products} 
             setCurrentProduct={setCurrentProduct} 
             onClearRedirect={() => setPendingRedirectId(null)}
          />
          <Navbar currentPage={activePage} setPage={setActivePage} />
          
          <main className="animate-in fade-in duration-300">
            <Routes>
               <Route path="/" element={
                  <Home 
                     setCurrentProduct={setCurrentProduct}
                     onSearchOpen={() => setIsSearchOpen(true)}
                     onNotificationOpen={() => setIsNotifOpen(true)}
                     products={products}
                     vendors={vendors}
                     wishlist={wishlist}
                     toggleWishlist={toggleWishlist}
                     cartCount={cart.reduce((a, b) => a + b.quantity, 0)}
                     addToCart={addToCart}
                     notificationsCount={notifications.filter(n => !n.read).length}
                     games={games}
                     userMT={userMT}
                     onOpenTopUp={() => setIsTopUpOpen(true)}
                     heroSlides={heroSlides}
                     campaigns={campaigns}
                     onCampaignClick={() => {}}
                  />
               } />
               <Route path="/thrift" element={
                  <ThriftFeed 
                    vendors={vendors} 
                    products={products} 
                    onProductClick={(p) => setCurrentProduct(p)}
                    // Props for ProductDetail Modal
                    addToCart={addToCart}
                    toggleWishlist={toggleWishlist}
                    wishlist={wishlist}
                    addToast={addToast}
                    onCreateOrder={() => {}} 
                    onBid={() => {}}
                    userMT={userMT}
                  />
               } />
               <Route path="/auction" element={<AuctionFeed setCurrentProduct={setCurrentProduct} products={products} />} />
               <Route path="/product/:id" element={
                  <ProductDetail 
                     product={currentProduct}
                     addToCart={addToCart}
                     toggleWishlist={toggleWishlist}
                     wishlist={wishlist}
                     addToast={addToast}
                     onCreateOrder={() => {}}
                     onBid={() => {}}
                     userMT={userMT}
                  />
               } />
               <Route path="/cart" element={
                  <CartPage 
                     cart={cart}
                     removeFromCart={(id) => {
                        const newCart = cart.filter(i => i.id !== id);
                        setCart(newCart);
                        StorageService.saveData(STORAGE_KEYS.CART, newCart);
                     }}
                     updateQuantity={(id, delta) => {
                        const newCart = cart.map(i => i.id === id ? { ...i, quantity: Math.max(1, i.quantity + delta) } : i);
                        setCart(newCart);
                        StorageService.saveData(STORAGE_KEYS.CART, newCart);
                     }}
                     clearCart={() => {
                        setCart([]);
                        StorageService.saveData(STORAGE_KEYS.CART, []);
                     }}
                     userMT={userMT}
                     onCheckout={() => {}}
                  />
               } />
               <Route path="/profile" element={
                  <UserProfile 
                     onLogout={handleLogout}
                     wishlist={wishlist}
                     products={products}
                     setCurrentProduct={setCurrentProduct}
                     isVendor={userRole === 'VENDOR'}
                     following={[]}
                     orders={orders}
                     isAdmin={userRole === 'ADMIN'}
                     userRewards={[]}
                     userMT={userMT}
                     onOpenTopUp={() => setIsTopUpOpen(true)}
                     transactions={transactions}
                     isDarkMode={isDarkMode}
                     toggleDarkMode={() => setIsDarkMode(!isDarkMode)}
                  />
               } />
               <Route path="/dashboard" element={
                  <VendorDashboard 
                     vendor={vendors[0]} // Mock
                     products={products}
                     orders={orders}
                     games={games}
                     onUpdateVendor={() => {}}
                     onAddProduct={(p) => { setProducts(StorageService.saveProduct(p)); }}
                     onUpdateProduct={() => {}}
                     onDeleteProduct={() => {}}
                     onUpdateOrder={() => {}}
                     onAddGame={(g) => { setGames(StorageService.saveGame(g)); }}
                     onDeleteGame={() => {}}
                     adminMessages={[]}
                     onSendAdminMessage={() => {}}
                     onLogout={handleLogout}
                     campaigns={campaigns}
                     onAddCampaign={(c) => { setCampaigns(StorageService.saveCampaign(c)); }}
                  />
               } />
               <Route path="/admin" element={
                  <AdminPanel 
                     vendors={vendors}
                     products={products}
                     onBanVendor={() => {}}
                     onVerifyVendor={() => {}}
                     onDeleteProduct={() => {}}
                     onUpdateProduct={() => {}}
                     onLogout={handleLogout}
                     campaigns={campaigns}
                     onUpdateCampaign={() => {}}
                  />
               } />
               <Route path="/become-vendor" element={<VendorApplication onApply={() => {}} />} />
               <Route path="/chat" element={<ChatList vendors={vendors} />} />
               <Route path="/chat/vendor/:vendorId" element={<DirectChat vendors={vendors} />} />
               <Route path="/haggle/:id" element={<HaggleChat product={currentProduct} products={products} onCreateOrder={() => {}} userMT={userMT} />} />
               <Route path="/shop/:id" element={
                  <VendorProfile 
                     setCurrentProduct={setCurrentProduct}
                     vendors={vendors}
                     products={products}
                     wishlist={wishlist}
                     toggleWishlist={toggleWishlist}
                     following={[]}
                     toggleFollow={() => {}}
                     addToCart={addToCart}
                     vendorGames={games}
                     userTokens={userMT}
                     isDarkMode={isDarkMode}
                  />
               } />
               <Route path="/gold" element={<LandingPage onLaunchApp={() => {}} isDarkMode={isDarkMode} toggleDarkMode={() => setIsDarkMode(!isDarkMode)} />} />
               <Route path="/sell" element={<SellItem isVendor={userRole === 'VENDOR'} vendor={vendors[0]} onAddProduct={(p) => { setProducts(StorageService.saveProduct(p)); }} />} />
               
               {/* Fallback */}
               <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>

          {/* Modals & Overlays */}
          <SearchOverlayWithNavigation 
             isOpen={isSearchOpen} 
             onClose={() => setIsSearchOpen(false)} 
             setCurrentProduct={setCurrentProduct} 
             products={products} 
          />
          <NotificationPanel isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} notifications={notifications} />
          {isTopUpOpen && <TokenTopUpModal onClose={() => setIsTopUpOpen(false)} onTopUp={handleTopUp} />}
          <ToastContainer toasts={toasts} removeToast={removeToast} />
       </div>
    </HashRouter>
  );
};

export default App;
