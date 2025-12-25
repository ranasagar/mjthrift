
import React, { useState, useMemo } from 'react';
import { 
  Package, TrendingUp, Plus, Edit3, Trash2, 
  Search, CheckCircle, X, 
  DollarSign, ArrowLeft, Image as ImageIcon,
  Eye, Gamepad2, Gift,
  BarChart2, Zap, LogOut, Megaphone
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AreaChart, XAxis, Tooltip, ResponsiveContainer, Area, CartesianGrid } from 'recharts';
import { Product, ProductType, Vendor, Order, VendorStatus, AdminMessage, VendorGame, GameRewardType, Campaign } from '../types';
import { CATEGORIES } from '../constants';

interface VendorDashboardProps {
  vendor: Vendor;
  products: Product[];
  orders: Order[];
  games: VendorGame[];
  onUpdateVendor: (updates: Partial<Vendor>) => void;
  onAddProduct: (product: Product) => void;
  onUpdateProduct: (id: string, updates: Partial<Product>) => void;
  onDeleteProduct: (id: string) => void;
  onUpdateOrder: (id: string, status: Order['status']) => void;
  onAddGame: (game: VendorGame) => void;
  onDeleteGame: (id: string) => void;
  adminMessages: AdminMessage[];
  onSendAdminMessage: (text: string) => void;
  onLogout: () => void;
  campaigns: Campaign[];
  onAddCampaign: (campaign: Campaign) => void;
}

const VendorDashboard: React.FC<VendorDashboardProps> = ({
  vendor,
  products,
  orders,
  games,
  onUpdateVendor,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onDeleteGame,
  onLogout,
  onAddGame,
  campaigns,
  onAddCampaign
}) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'marketing' | 'settings' | 'support' | 'games'>('overview');
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [isGameModalOpen, setIsGameModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Marketing State (Ad Creator)
  const [adStep, setAdStep] = useState(1);
  const [newCampaign, setNewCampaign] = useState<Partial<Campaign>>({
     placement: 'FEED',
     dailyBudget: 100,
     duration: 3
  });
  const [selectedProductForAd, setSelectedProductForAd] = useState<Product | null>(null);

  // Search & Filter State
  const [productSearch, setProductSearch] = useState('');
  const [productTypeFilter] = useState<'ALL' | ProductType>('ALL');
  
  const [orderSearch] = useState('');
  const [orderStatusFilter] = useState<string>('ALL');

  // Filter data for current vendor
  const myProducts = products.filter(p => p.vendor.id === vendor.id);
  const myOrders = orders.filter(o => o.product.vendor.id === vendor.id);
  const myGames = games.filter(g => g.vendorId === vendor.id);
  
  const totalRevenue = myOrders.reduce((sum, o) => sum + o.total, 0);
  const totalSales = myOrders.length;
  const totalViews = myProducts.reduce((sum, p) => sum + (p.likes * 12), 0); // Fake logic for views

  // Filtered Lists
  const filteredInventory = myProducts.filter(p => 
    (productTypeFilter === 'ALL' || p.type === productTypeFilter) &&
    p.title.toLowerCase().includes(productSearch.toLowerCase())
  );

  // Dynamic Chart Data
  const chartData = useMemo(() => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = new Date();
    const data = [];
    const baseValue = totalRevenue > 0 ? totalRevenue / 7 : 1000;
    for (let i = 6; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        const dayName = days[d.getDay()];
        const variance = Math.random() * 0.4 + 0.8;
        data.push({
            name: dayName,
            value: Math.floor(baseValue * variance)
        });
    }
    return data;
  }, [totalRevenue]);

  const toggleStatus = () => {
    const newStatus = vendor.status === VendorStatus.ONLINE ? VendorStatus.OFFLINE : VendorStatus.ONLINE;
    onUpdateVendor({ status: newStatus });
  };

  const handleSaveProduct = (productData: any) => {
    if (editingProduct) {
      onUpdateProduct(editingProduct.id, productData);
    } else {
      onAddProduct({
        ...productData,
        id: `p-${Date.now()}`,
        vendor: vendor,
        likes: 0,
        reviews: [],
        images: productData.images || [productData.image],
        // Default auction fields if type is auction
        currentBid: productData.type === ProductType.AUCTION ? productData.price : undefined,
        bids: productData.type === ProductType.AUCTION ? 0 : undefined,
      });
    }
    setIsProductModalOpen(false);
    setEditingProduct(null);
  };

  const handleSaveGame = (gameData: any) => {
    onAddGame({
      ...gameData,
      id: `g-${Date.now()}`,
      vendorId: vendor.id,
    });
    setIsGameModalOpen(false);
  };

  // --- AD MANAGER LOGIC ---
  const estimateReach = (budget: number) => {
     // Simulation: 1 MT = 5-8 People Reach
     const min = budget * 5;
     const max = budget * 8;
     return `${min.toLocaleString()} - ${max.toLocaleString()}`;
  };

  const handleSubmitCampaign = () => {
     if(!selectedProductForAd) return;
     
     const totalCost = (newCampaign.dailyBudget || 100) * (newCampaign.duration || 3);
     
     const campaign: Campaign = {
        id: `cmp-${Date.now()}`,
        vendorId: vendor.id,
        productId: selectedProductForAd.id,
        productImage: selectedProductForAd.image,
        productTitle: selectedProductForAd.title,
        placement: newCampaign.placement || 'FEED',
        dailyBudget: newCampaign.dailyBudget || 100,
        duration: newCampaign.duration || 3,
        totalCost: totalCost,
        status: 'PENDING',
        stats: { impressions: 0, clicks: 0, cpc: 0 },
        createdAt: new Date().toISOString()
     };
     onAddCampaign(campaign);
     setSelectedProductForAd(null); // Reset form
     setAdStep(1);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#050505] text-gray-900 dark:text-white pb-24 relative overflow-hidden transition-colors duration-300">
      
      {/* Background Ambience */}
      <div className="fixed top-0 left-0 w-full h-96 bg-gradient-to-b from-purple-100 dark:from-purple-900/20 to-gray-50 dark:to-[#050505] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 pt-4 relative z-10">
        {/* Header - Creator Studio Style */}
        <div className="relative rounded-3xl overflow-hidden mb-8 border border-gray-200 dark:border-white/10 bg-white dark:bg-[#111] shadow-xl">
           <div className="h-32 w-full relative overflow-hidden">
              <img src={vendor.coverImage || "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=800"} className="w-full h-full object-cover blur-sm opacity-50" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white dark:to-[#111]" />
              
              <button onClick={() => navigate('/profile')} className="absolute top-4 left-4 p-2 bg-black/40 backdrop-blur rounded-full text-white hover:bg-white/10 border border-white/10">
                <ArrowLeft size={20}/>
              </button>
              
              <button onClick={onLogout} className="absolute top-4 right-4 px-4 py-2 bg-red-500/20 backdrop-blur rounded-full text-white text-xs font-bold hover:bg-red-500 hover:text-white transition-colors border border-red-500/30 flex items-center gap-2">
                 <LogOut size={14}/> Logout
              </button>
           </div>

           <div className="px-6 pb-6 flex flex-col md:flex-row items-end md:items-center justify-between gap-4 -mt-12 relative z-20">
              <div className="flex items-end gap-4">
                 <div className="w-24 h-24 rounded-2xl p-1 bg-white dark:bg-[#111] border border-gray-200 dark:border-white/10 shadow-xl">
                    <img src={vendor.avatar} className="w-full h-full object-cover rounded-xl" />
                 </div>
                 <div className="mb-2">
                    <h1 className="text-2xl font-bold flex items-center gap-2 text-gray-900 dark:text-white">
                      {vendor.name} 
                      {vendor.verified && <CheckCircle size={18} className="text-blue-500 dark:text-blue-400" fill="currentColor" color="white" />}
                    </h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400 font-mono tracking-wide">@{vendor.handle}</p>
                 </div>
              </div>

              <div className="flex items-center gap-3">
                 <div className="flex flex-col items-end mr-4">
                    <span className="text-[10px] uppercase font-bold text-gray-500 uppercase tracking-widest">Store Status</span>
                    <div className="flex items-center gap-2">
                       <span className={`w-2 h-2 rounded-full ${vendor.status === VendorStatus.ONLINE ? 'bg-neon-green shadow-[0_0_10px_#39ff14]' : 'bg-gray-400'}`} />
                       <span className={`font-bold text-sm ${vendor.status === VendorStatus.ONLINE ? 'text-neon-green' : 'text-gray-400'}`}>
                          {vendor.status === VendorStatus.ONLINE ? 'ONLINE' : 'OFFLINE'}
                       </span>
                    </div>
                 </div>
                 <button 
                    onClick={toggleStatus} 
                    className={`p-3 rounded-xl border transition-all active:scale-95 ${vendor.status === VendorStatus.ONLINE ? 'bg-neon-green/10 border-neon-green text-neon-green' : 'bg-gray-100 dark:bg-white/5 border-gray-200 dark:border-white/10 text-gray-600 dark:text-white'}`}
                 >
                    <Zap size={20} fill={vendor.status === VendorStatus.ONLINE ? "currentColor" : "none"} />
                 </button>
              </div>
           </div>
        </div>

        {/* Tab Navigation Pill */}
        <div className="flex justify-center mb-8">
           <div className="flex bg-white dark:bg-[#111] p-1.5 rounded-2xl border border-gray-200 dark:border-white/10 overflow-x-auto hide-scrollbar max-w-full">
            {[
              { id: 'overview', label: 'Stats', icon: BarChart2 },
              { id: 'products', label: 'Items', icon: Package },
              { id: 'marketing', label: 'Ad Manager', icon: Megaphone },
              { id: 'orders', label: 'Orders', icon: TrendingUp },
              { id: 'games', label: 'Arcade', icon: Gamepad2 },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
                  activeTab === tab.id 
                    ? 'bg-black dark:bg-white text-white dark:text-black shadow-lg' 
                    : 'text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/5'
                }`}
              >
                <tab.icon size={16} /> {tab.label}
              </button>
            ))}
           </div>
        </div>

        {/* CONTENT AREA */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-300 min-h-[500px]">
          
          {/* 1. OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <StatCard 
                   title="Total Revenue" 
                   value={`Rs. ${totalRevenue.toLocaleString()}`} 
                   trend="+12% vs last week" 
                   icon={DollarSign} 
                   color="from-purple-600 to-blue-600"
                />
                <StatCard 
                   title="Total Orders" 
                   value={totalSales.toString()} 
                   trend="+5 new today" 
                   icon={Package} 
                   color="from-pink-500 to-rose-500"
                />
                <StatCard 
                   title="Store Views" 
                   value={totalViews.toLocaleString()} 
                   trend="+124 visitors" 
                   icon={Eye} 
                   color="from-amber-400 to-orange-500"
                />
              </div>

              <div className="bg-white dark:bg-[#111] rounded-3xl p-6 border border-gray-200 dark:border-white/10 shadow-xl">
                <div className="flex justify-between items-center mb-6">
                   <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                     <TrendingUp className="text-neon-green" size={20}/> Sales Analytics
                   </h3>
                </div>
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                       <defs>
                          <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                             <stop offset="5%" stopColor="#ff00ff" stopOpacity={0.3}/>
                             <stop offset="95%" stopColor="#ff00ff" stopOpacity={0}/>
                          </linearGradient>
                       </defs>
                       <CartesianGrid strokeDasharray="3 3" stroke="#444" vertical={false} opacity={0.2} />
                       <XAxis dataKey="name" stroke="#888" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                       <Tooltip 
                          contentStyle={{backgroundColor:'#111', border:'1px solid #333', borderRadius:'10px'}} 
                          itemStyle={{color:'#fff'}}
                       />
                       <Area type="monotone" dataKey="value" stroke="#ff00ff" strokeWidth={3} fillOpacity={1} fill="url(#colorVal)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {/* 2. PRODUCTS TAB */}
          {activeTab === 'products' && (
             <div className="space-y-4">
                <div className="flex justify-between items-center bg-white dark:bg-[#111] p-4 rounded-2xl border border-gray-200 dark:border-white/10">
                   <div className="relative flex-1 max-w-sm">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                      <input 
                         value={productSearch}
                         onChange={(e) => setProductSearch(e.target.value)}
                         placeholder="Search your inventory..."
                         className="w-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl pl-9 pr-4 py-2 text-sm text-gray-900 dark:text-white outline-none"
                      />
                   </div>
                   <button 
                      onClick={() => { setEditingProduct(null); setIsProductModalOpen(true); }}
                      className="ml-4 px-4 py-2 bg-neon-pink text-black font-bold rounded-xl flex items-center gap-2 hover:scale-105 transition-transform"
                   >
                      <Plus size={18}/> Add Item
                   </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                   {filteredInventory.map(product => (
                      <div key={product.id} className="bg-white dark:bg-[#111] border border-gray-200 dark:border-white/10 rounded-2xl p-4 flex gap-4 group hover:border-gray-300 dark:hover:border-white/30 transition-colors">
                         <div className="w-20 h-20 bg-gray-200 dark:bg-gray-800 rounded-xl overflow-hidden shrink-0">
                            <img src={product.image} className="w-full h-full object-cover"/>
                         </div>
                         <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-start mb-1">
                               <h3 className="font-bold text-gray-900 dark:text-white truncate">{product.title}</h3>
                               <span className={`text-[9px] px-2 py-0.5 rounded font-bold uppercase ${product.type === ProductType.AUCTION ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 'bg-green-500/10 text-green-500 border border-green-500/20'}`}>
                                  {product.type === 'AUCTION' ? 'Auction' : 'Fixed'}
                               </span>
                            </div>
                            <p className="text-sm font-bold text-gray-900 dark:text-white">Rs. {product.price.toLocaleString()}</p>
                            <p className="text-[10px] text-gray-500 dark:text-gray-400 mt-1">{product.category || 'Streetwear'} • {product.condition}</p>
                            
                            <div className="flex gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                               <button onClick={() => { setEditingProduct(product); setIsProductModalOpen(true); }} className="p-1.5 bg-gray-100 dark:bg-white/10 rounded-lg hover:text-blue-500">
                                  <Edit3 size={14}/>
                               </button>
                               <button onClick={() => onDeleteProduct(product.id)} className="p-1.5 bg-gray-100 dark:bg-white/10 rounded-lg hover:text-red-500">
                                  <Trash2 size={14}/>
                               </button>
                            </div>
                         </div>
                      </div>
                   ))}
                </div>
             </div>
          )}

          {/* 3. GAMES TAB */}
          {activeTab === 'games' && (
             <div className="space-y-4">
                <div className="flex justify-between items-center bg-white dark:bg-[#111] p-4 rounded-2xl border border-gray-200 dark:border-white/10">
                   <h3 className="font-bold text-gray-900 dark:text-white">Active Arcade Machines</h3>
                   <button 
                      onClick={() => setIsGameModalOpen(true)}
                      className="px-4 py-2 bg-purple-600 text-white font-bold rounded-xl flex items-center gap-2 hover:scale-105 transition-transform"
                   >
                      <Plus size={18}/> Create Game
                   </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {myGames.map(game => (
                      <div key={game.id} className="bg-white dark:bg-[#111] border border-gray-200 dark:border-white/10 rounded-2xl p-5 relative overflow-hidden">
                         <div className="absolute top-0 right-0 w-24 h-24 bg-purple-600/10 rounded-bl-full -mr-4 -mt-4"></div>
                         <div className="flex justify-between items-start mb-4 relative z-10">
                            <div className="flex items-center gap-3">
                               <div className="p-3 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-xl">
                                  <Gamepad2 size={24}/>
                                </div>
                               <div>
                                  <h3 className="font-bold text-lg text-gray-900 dark:text-white">{game.title}</h3>
                                  <p className="text-xs text-gray-500 dark:text-gray-400">Entry: {game.entryCost} MT</p>
                               </div>
                            </div>
                            <button onClick={() => onDeleteGame(game.id)} className="text-gray-400 hover:text-red-500"><X size={18}/></button>
                         </div>
                         
                         <div className="space-y-2">
                            {game.rewards.map((reward, i) => (
                               <div key={i} className="flex justify-between items-center text-xs bg-gray-50 dark:bg-white/5 p-2 rounded-lg border border-gray-200 dark:border-white/5">
                                  <div className="flex items-center gap-2">
                                     <Gift size={12} className={reward.stock > 0 ? "text-neon-pink" : "text-gray-500"}/>
                                     <span className="text-gray-700 dark:text-gray-300">{reward.value} ({reward.rarity})</span>
                                  </div>
                                  <span className={`font-bold ${reward.stock > 0 ? 'text-green-500' : 'text-red-500'}`}>
                                     {reward.stock} left
                                  </span>
                               </div>
                            ))}
                         </div>
                      </div>
                   ))}
                </div>
             </div>
          )}

          {/* 4. MARKETING TAB - MILIJULI AD MANAGER */}
          {activeTab === 'marketing' && (
             <div className="space-y-8 animate-in fade-in duration-300">
                {/* Intro Banner */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 relative overflow-hidden shadow-2xl">
                   <div className="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full blur-[60px]" />
                   <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-4">
                         <div className="p-2 bg-white/20 rounded-lg"><Megaphone size={24} className="text-white"/></div>
                         <h2 className="text-2xl font-bold text-white">Milijuli Ad Manager</h2>
                      </div>
                      <p className="text-blue-100 max-w-xl mb-6">
                         Create internal campaigns to boost your products across the app. 
                         Reach thousands of thrift lovers using your Milijuli Tokens (MT).
                      </p>
                      <button 
                         onClick={() => setAdStep(1)}
                         className="px-6 py-3 bg-white text-blue-900 font-bold rounded-xl hover:scale-105 transition-transform flex items-center gap-2"
                      >
                         <Plus size={18} /> Create Campaign
                      </button>
                   </div>
                </div>

                {/* Campaign Creator Flow */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                   {/* Left: Configuration Form */}
                   <div className="bg-white dark:bg-[#111] p-6 rounded-3xl border border-gray-200 dark:border-white/10 shadow-sm relative">
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                         <Edit3 size={18} className="text-neon-pink"/> New Campaign
                      </h3>
                      
                      {/* Step Indicator */}
                      <div className="flex gap-2 mb-6">
                         {[1, 2, 3].map(step => (
                            <div key={step} className={`h-1 flex-1 rounded-full transition-colors ${adStep >= step ? 'bg-blue-600' : 'bg-gray-200 dark:bg-white/10'}`} />
                         ))}
                      </div>

                      {/* Step 1: Select Product */}
                      {adStep === 1 && (
                         <div className="space-y-4 animate-in slide-in-from-right">
                            <label className="text-xs font-bold text-gray-500 uppercase">Select Product to Boost</label>
                            {selectedProductForAd ? (
                               <div className="flex items-center gap-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-500/30">
                                  <img src={selectedProductForAd.image} className="w-12 h-12 rounded-lg object-cover" />
                                  <div className="flex-1">
                                     <p className="text-sm font-bold text-gray-900 dark:text-white line-clamp-1">{selectedProductForAd.title}</p>
                                     <p className="text-xs text-gray-500">Rs. {selectedProductForAd.price}</p>
                                  </div>
                                  <button onClick={() => setSelectedProductForAd(null)} className="p-2 text-blue-500 hover:bg-blue-500/10 rounded-full"><X size={16}/></button>
                               </div>
                            ) : (
                               <div className="grid grid-cols-3 gap-2 max-h-60 overflow-y-auto">
                                  {myProducts.map(p => (
                                     <div key={p.id} onClick={() => setSelectedProductForAd(p)} className="cursor-pointer border border-gray-200 dark:border-white/10 hover:border-blue-500 rounded-lg p-2 text-center group">
                                        <img src={p.image} className="w-full h-20 object-cover rounded-md mb-2 group-hover:scale-105 transition-transform" />
                                        <p className="text-[10px] text-gray-500 truncate">{p.title}</p>
                                     </div>
                                  ))}
                               </div>
                            )}
                            <button 
                               onClick={() => setAdStep(2)} 
                               disabled={!selectedProductForAd}
                               className="w-full py-4 mt-4 bg-gray-100 dark:bg-white/10 text-gray-900 dark:text-white font-bold rounded-xl disabled:opacity-50"
                            >
                               Next: Budget & Duration
                            </button>
                         </div>
                      )}

                      {/* Step 2: Budget & Duration */}
                      {adStep === 2 && (
                         <div className="space-y-6 animate-in slide-in-from-right">
                            <div>
                               <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Daily Budget (MT)</label>
                               <div className="flex items-center gap-4">
                                  <input 
                                     type="range" 
                                     min="50" 
                                     max="1000" 
                                     step="50"
                                     value={newCampaign.dailyBudget}
                                     onChange={(e) => setNewCampaign({ ...newCampaign, dailyBudget: parseInt(e.target.value) })}
                                     className="flex-1 accent-blue-600 h-2 bg-gray-200 dark:bg-white/10 rounded-lg appearance-none cursor-pointer"
                                  />
                                  <div className="px-4 py-2 bg-gray-100 dark:bg-white/10 rounded-lg font-mono text-sm font-bold w-24 text-center">
                                     {newCampaign.dailyBudget} MT
                                  </div>
                               </div>
                            </div>

                            <div>
                               <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Duration</label>
                               <div className="flex gap-2">
                                  {[1, 3, 7, 14, 30].map(d => (
                                     <button 
                                        key={d}
                                        onClick={() => setNewCampaign({ ...newCampaign, duration: d })}
                                        className={`flex-1 py-2 rounded-lg text-xs font-bold border transition-all ${
                                           newCampaign.duration === d 
                                           ? 'bg-blue-600 text-white border-blue-600' 
                                           : 'bg-white dark:bg-white/5 text-gray-500 border-gray-200 dark:border-white/10'
                                        }`}
                                     >
                                        {d} Days
                                     </button>
                                  ))}
                               </div>
                            </div>

                            {/* Summary Card */}
                            <div className="bg-gray-50 dark:bg-white/5 p-4 rounded-xl space-y-2 border border-gray-200 dark:border-white/10">
                               <div className="flex justify-between text-sm">
                                  <span className="text-gray-500">Estimated Daily Reach</span>
                                  <span className="font-bold text-gray-900 dark:text-white">{estimateReach(newCampaign.dailyBudget || 100)}</span>
                               </div>
                               <div className="flex justify-between text-sm">
                                  <span className="text-gray-500">Total Spend</span>
                                  <span className="font-bold text-blue-500">{(newCampaign.dailyBudget || 100) * (newCampaign.duration || 3)} MT</span>
                               </div>
                            </div>

                            <div className="flex gap-2">
                               <button onClick={() => setAdStep(1)} className="flex-1 py-4 bg-gray-100 dark:bg-white/10 font-bold rounded-xl text-sm">Back</button>
                               <button onClick={() => setAdStep(3)} className="flex-1 py-4 bg-blue-600 text-white font-bold rounded-xl text-sm">Next: Preview</button>
                            </div>
                         </div>
                      )}

                      {/* Step 3: Review & Submit */}
                      {adStep === 3 && (
                         <div className="space-y-6 animate-in slide-in-from-right">
                            <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-xl border border-green-200 dark:border-green-500/30 text-center">
                               <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-3 text-green-600 dark:text-green-400">
                                  <CheckCircle size={24}/>
                               </div>
                               <h4 className="font-bold text-gray-900 dark:text-white mb-1">Ready to Launch</h4>
                               <p className="text-xs text-gray-500 dark:text-gray-400 max-w-xs mx-auto">
                                  Your campaign will be reviewed by our team. If approved, <strong>{(newCampaign.dailyBudget || 100) * (newCampaign.duration || 3)} MT</strong> will be deducted.
                               </p>
                            </div>

                            <div className="flex gap-2">
                               <button onClick={() => setAdStep(2)} className="flex-1 py-4 bg-gray-100 dark:bg-white/10 font-bold rounded-xl text-sm">Back</button>
                               <button 
                                  onClick={handleSubmitCampaign} 
                                  className="flex-[2] py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30"
                               >
                                  Submit Campaign
                               </button>
                            </div>
                         </div>
                      )}
                   </div>

                   {/* Right: Ad Preview */}
                   <div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                         <Eye size={18} className="text-neon-pink"/> Ad Preview (Feed)
                      </h3>
                      
                      <div className="bg-white dark:bg-[#111] p-4 rounded-3xl border border-gray-200 dark:border-white/10 max-w-sm mx-auto shadow-2xl relative overflow-hidden pointer-events-none">
                         <div className="relative rounded-2xl overflow-hidden bg-gray-100 dark:bg-[#050505] border border-yellow-500/50 shadow-[0_0_15px_rgba(234,179,8,0.2)]">
                            {/* Promoted Badge */}
                            <div className="absolute top-0 right-0 bg-yellow-400 text-black text-[9px] font-bold px-2 py-1 rounded-bl-xl z-30 flex items-center gap-1 shadow-sm">
                               <Zap size={10} fill="currentColor"/> SPONSORED
                            </div>

                            <div className="aspect-[4/5] relative">
                               {selectedProductForAd ? (
                                  <img src={selectedProductForAd.image} className="w-full h-full object-cover" />
                               ) : (
                                  <div className="w-full h-full bg-gray-200 dark:bg-white/5 flex items-center justify-center text-gray-400 flex-col gap-2">
                                     <ImageIcon size={32}/>
                                     <span className="text-xs">Select Product</span>
                                  </div>
                               )}
                               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                            </div>

                            <div className="p-3 relative -mt-12">
                               <h3 className="text-white font-bold text-sm line-clamp-1">{selectedProductForAd?.title || 'Product Title'}</h3>
                               <p className="text-neon-pink font-black text-lg">Rs. {selectedProductForAd?.price || '0'}</p>
                            </div>
                         </div>
                      </div>
                      
                      <p className="text-center text-xs text-gray-500 mt-4">
                         *Preview shows how your item will appear in the main feed with priority placement.
                      </p>
                   </div>
                </div>

                {/* Campaign History Table */}
                <div className="bg-white dark:bg-[#111] p-6 rounded-3xl border border-gray-200 dark:border-white/10 shadow-sm mt-8">
                   <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Your Campaigns</h3>
                   {campaigns.length === 0 ? (
                      <div className="text-center py-10 text-gray-500">No campaigns yet. Boost your first item!</div>
                   ) : (
                      <div className="overflow-x-auto">
                         <table className="w-full text-left text-sm">
                            <thead className="text-xs text-gray-500 uppercase border-b border-gray-200 dark:border-white/10">
                               <tr>
                                  <th className="pb-3 pl-2">Product</th>
                                  <th className="pb-3">Budget</th>
                                  <th className="pb-3">Total Spend</th>
                                  <th className="pb-3">Status</th>
                                  <th className="pb-3 text-right">Est. Reach</th>
                               </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                               {campaigns.map(c => (
                                  <tr key={c.id}>
                                     <td className="py-3 pl-2 flex items-center gap-3">
                                        <img src={c.productImage} className="w-10 h-10 rounded-lg object-cover bg-gray-200" />
                                        <div>
                                           <span className="font-bold text-gray-900 dark:text-white block">{c.productTitle}</span>
                                           <span className="text-[10px] text-gray-500">{c.duration} Days</span>
                                        </div>
                                     </td>
                                     <td className="py-3 text-gray-500">{c.dailyBudget} MT/day</td>
                                     <td className="py-3 font-bold text-blue-500">{c.totalCost} MT</td>
                                     <td className="py-3">
                                        <span className={`px-2 py-1 rounded text-[10px] font-bold ${
                                           c.status === 'ACTIVE' ? 'bg-green-100 text-green-600' : 
                                           c.status === 'PENDING' ? 'bg-yellow-100 text-yellow-600' : 
                                           c.status === 'REJECTED' ? 'bg-red-100 text-red-600' :
                                           'bg-gray-100 text-gray-600'
                                        }`}>
                                           {c.status}
                                        </span>
                                     </td>
                                     <td className="py-3 text-right font-mono text-gray-500">{estimateReach(c.dailyBudget)}</td>
                                  </tr>
                               ))}
                            </tbody>
                         </table>
                      </div>
                   )}
                </div>
             </div>
          )}
        </div>
      </div>

      {isProductModalOpen && (
        <ProductModal 
          product={editingProduct} 
          onClose={() => setIsProductModalOpen(false)} 
          onSave={handleSaveProduct}
        />
      )}

      {isGameModalOpen && (
        <GameModal 
          vendorId={vendor.id} 
          onClose={() => setIsGameModalOpen(false)} 
          onSave={handleSaveGame} 
        />
      )}
    </div>
  );
};

const StatCard = ({ title, value, trend, icon: Icon, color }: any) => (
  <div className="bg-white dark:bg-[#111] p-6 rounded-3xl border border-gray-200 dark:border-white/10 shadow-xl relative overflow-hidden group">
    <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${color} opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity`} />
    <div className="flex justify-between items-start relative z-10">
      <div>
        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">{title}</p>
        <h3 className="text-2xl font-black text-gray-900 dark:text-white">{value}</h3>
        <p className="text-xs text-green-500 font-bold mt-1 flex items-center gap-1">
          <TrendingUp size={12} /> {trend}
        </p>
      </div>
      <div className={`p-3 rounded-xl bg-gradient-to-br ${color} text-white shadow-lg`}>
        <Icon size={20} />
      </div>
    </div>
  </div>
);

const ProductModal = ({ product, onClose, onSave }: { product: Product | null, onClose: () => void, onSave: (p: any) => void }) => {
  const [formData, setFormData] = useState({
    title: product?.title || '',
    price: product?.price || 0,
    type: product?.type || ProductType.THRIFT,
    category: (product as any)?.category || CATEGORIES[0],
    condition: product?.condition || 'Used - Good',
    image: product?.image || 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&q=80&w=600',
    description: product?.description || ''
  });

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in zoom-in duration-200">
      <div className="bg-white dark:bg-[#111] w-full max-w-md rounded-3xl border border-gray-200 dark:border-white/10 p-6 shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">{product ? 'Edit Product' : 'New Product'}</h2>
          <button onClick={onClose}><X size={20} className="text-gray-500"/></button>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase">Title</label>
            <input 
              value={formData.title} 
              onChange={e => setFormData({...formData, title: e.target.value})}
              className="w-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-2 mt-1 text-sm text-gray-900 dark:text-white"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase">Price</label>
              <input 
                type="number"
                value={formData.price} 
                onChange={e => setFormData({...formData, price: Number(e.target.value)})}
                className="w-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-2 mt-1 text-sm text-gray-900 dark:text-white"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-500 uppercase">Type</label>
              <select 
                value={formData.type} 
                onChange={e => setFormData({...formData, type: e.target.value as ProductType})}
                className="w-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-2 mt-1 text-sm text-gray-900 dark:text-white outline-none"
              >
                <option value={ProductType.THRIFT}>Thrift</option>
                <option value={ProductType.AUCTION}>Auction</option>
              </select>
            </div>
          </div>
          <div>
             <label className="text-xs font-bold text-gray-500 uppercase">Category</label>
             <select 
               value={formData.category}
               onChange={e => setFormData({...formData, category: e.target.value})}
               className="w-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-2 mt-1 text-sm text-gray-900 dark:text-white outline-none"
             >
               {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
             </select>
          </div>
          <div>
             <label className="text-xs font-bold text-gray-500 uppercase">Image URL</label>
             <input 
               value={formData.image} 
               onChange={e => setFormData({...formData, image: e.target.value})}
               className="w-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-2 mt-1 text-sm text-gray-900 dark:text-white"
             />
          </div>
          
          <button 
            onClick={() => onSave(formData)}
            className="w-full py-4 bg-neon-pink text-black font-bold rounded-xl mt-4 hover:scale-105 transition-transform"
          >
            Save Product
          </button>
        </div>
      </div>
    </div>
  );
};

const GameModal = ({ vendorId, onClose, onSave }: { vendorId: string, onClose: () => void, onSave: (g: VendorGame) => void }) => {
  const [formData, setFormData] = useState<Partial<VendorGame>>({
    title: 'New Game',
    description: 'Win exclusive prizes',
    entryCost: 20,
    type: 'SLOTS',
    rewards: [
      { id: 'r1', type: GameRewardType.COUPON, name: '10% OFF', value: '10% OFF', description: 'Coupon', rarity: 'COMMON', stock: 100 },
      { id: 'r2', type: GameRewardType.COUPON, name: '20% OFF', value: '20% OFF', description: 'Coupon', rarity: 'RARE', stock: 20 }
    ]
  });

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in zoom-in duration-200">
      <div className="bg-white dark:bg-[#111] w-full max-w-md rounded-3xl border border-gray-200 dark:border-white/10 p-6 shadow-2xl overflow-y-auto max-h-[90vh]">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Create Arcade Game</h2>
          <button onClick={onClose}><X size={20} className="text-gray-500"/></button>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase">Game Title</label>
            <input 
              value={formData.title} 
              onChange={e => setFormData({...formData, title: e.target.value})}
              className="w-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-2 mt-1 text-sm text-gray-900 dark:text-white"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase">Entry Cost (MT)</label>
            <input 
              type="number"
              value={formData.entryCost} 
              onChange={e => setFormData({...formData, entryCost: Number(e.target.value)})}
              className="w-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-2 mt-1 text-sm text-gray-900 dark:text-white"
            />
          </div>
          
          <div className="bg-gray-50 dark:bg-white/5 p-4 rounded-xl border border-gray-200 dark:border-white/5">
             <h4 className="text-xs font-bold text-gray-500 uppercase mb-3">Rewards Config (Fixed)</h4>
             {formData.rewards?.map((r, i) => (
                <div key={i} className="flex gap-2 mb-2">
                   <input disabled value={r.name} className="flex-1 bg-white dark:bg-black border border-gray-200 dark:border-white/10 rounded-lg px-2 py-1 text-xs text-gray-500" />
                   <input 
                      type="number" 
                      value={r.stock} 
                      onChange={e => {
                         const newRewards = [...(formData.rewards || [])];
                         newRewards[i].stock = parseInt(e.target.value);
                         setFormData({...formData, rewards: newRewards});
                      }}
                      className="w-16 bg-white dark:bg-black border border-gray-200 dark:border-white/10 rounded-lg px-2 py-1 text-xs text-gray-900 dark:text-white"
                   />
                </div>
             ))}
             <p className="text-[10px] text-gray-400 mt-2">Adjust stock levels for each prize tier.</p>
          </div>

          <button 
            onClick={() => onSave(formData as VendorGame)}
            className="w-full py-4 bg-purple-600 text-white font-bold rounded-xl mt-4 hover:scale-105 transition-transform shadow-lg shadow-purple-600/20"
          >
            Launch Machine
          </button>
        </div>
      </div>
    </div>
  );
};

export default VendorDashboard;
