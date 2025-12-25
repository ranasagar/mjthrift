
import React, { useState } from 'react';
import { Package, Activity, Gift, Heart, Settings, ArrowLeft, LogOut, DollarSign, Download, Store, User, Smartphone, Bell, ToggleRight, ToggleLeft, Moon, Lock, X, Gavel, Clock, ChevronRight, Plus, Wallet, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Order, Product, UserReward, Transaction } from '../types';
import ReceiptModal from './ReceiptModal';

// 8. USER PROFILE (Functional Settings)
const UserProfile = ({ onLogout, wishlist, products, setCurrentProduct, isVendor, following, orders, isAdmin, userRewards, userMT, userBids, onOpenTopUp, transactions, isDarkMode, toggleDarkMode }: any) => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<'orders' | 'bids' | 'wishlist' | 'feed' | 'rewards' | 'wallet'>('orders');
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    
    // Functional Settings State
    const [notifications, setNotifications] = useState(true);
    // const [darkMode, setDarkMode] = useState(true); // Moved to App.tsx
    const [privacyMode, setPrivacyMode] = useState(false);

    const wishlistedProducts = products.filter((p: Product) => wishlist.includes(p.id));
    const feedProducts = products.filter((p: Product) => following.includes(p.vendor.id) && !p.vendor.isSuspended);
    
    // Filter products user has bid on (using IDs passed in userBids prop)
    const bidProducts = products.filter((p: Product) => userBids?.includes(p.id));
    
    const sortedOrders = [...orders].reverse();

    const handleBack = () => {
        if (window.history.state && window.history.state.idx > 0) {
            navigate(-1);
        } else {
            navigate('/');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-[#050505] pb-24 pt-safe-top px-4 max-w-7xl mx-auto transition-colors duration-300">
            {/* Top Bar */}
            <div className="flex justify-between items-center py-4 mb-4">
                <button onClick={handleBack} className="p-2.5 bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-full hover:bg-gray-200 dark:hover:bg-white/10 active:scale-95 transition-all text-gray-900 dark:text-white">
                  <ArrowLeft size={20}/>
                </button>
                <h1 className="text-lg font-bold text-gray-900 dark:text-white tracking-wide">My Profile</h1>
                <button 
                  onClick={() => setIsSettingsOpen(true)}
                  className="p-2.5 bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-full hover:bg-gray-200 dark:hover:bg-white/10 active:scale-95 transition-all text-gray-900 dark:text-white"
                >
                  <Settings size={20}/>
                </button>
            </div>
            
            {/* Profile Header Card */}
            <div className="bg-white dark:bg-[#111] border border-gray-200 dark:border-white/10 rounded-3xl p-6 mb-8 relative overflow-hidden shadow-sm dark:shadow-none">
                <div className="absolute top-0 right-0 w-40 h-40 bg-neon-purple/10 dark:bg-neon-purple/5 blur-[60px] rounded-full pointer-events-none" />
                
                <div className="flex items-center gap-5 relative z-10">
                    <div className="w-20 h-20 rounded-full p-[3px] bg-gradient-to-tr from-neon-pink via-purple-500 to-blue-500 shadow-[0_0_20px_rgba(255,0,255,0.3)]">
                        <img src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&q=80&w=200" className="w-full h-full rounded-full object-cover border-4 border-white dark:border-[#111]"/>
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-0.5">Srijana G.</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400 font-mono mb-3">@srijana_styles</p>
                        <div className="flex gap-2">
                           {isAdmin && <span className="px-2 py-0.5 rounded bg-indigo-500/10 dark:bg-indigo-500/20 border border-indigo-500/30 text-[10px] font-bold text-indigo-500 dark:text-indigo-400">ADMIN</span>}
                           {isVendor && <span className="px-2 py-0.5 rounded bg-neon-pink/10 dark:bg-neon-pink/20 border border-neon-pink/30 text-[10px] font-bold text-neon-pink">VENDOR</span>}
                           <span className="px-2 py-0.5 rounded bg-gray-100 dark:bg-white/10 border border-gray-200 dark:border-white/10 text-[10px] font-bold text-gray-600 dark:text-gray-300">Level 5</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-6 relative z-10">
                    {isVendor ? (
                      <button onClick={() => navigate('/dashboard')} className="col-span-2 py-3 bg-gray-100 dark:bg-white/10 rounded-xl text-xs font-bold border border-gray-200 dark:border-white/10 hover:bg-gray-200 dark:hover:bg-white/20 transition-all text-gray-900 dark:text-white">
                        Vendor Dashboard
                      </button>
                    ) : (
                      <button onClick={() => navigate('/become-vendor')} className="col-span-2 py-3 bg-gradient-to-r from-neon-pink to-purple-600 rounded-xl text-xs font-bold text-white shadow-lg hover:scale-[1.02] transition-transform flex items-center justify-center gap-2">
                        <Store size={14} /> Open Your Shop
                      </button>
                    )}
                </div>
            </div>

            {/* Wallet Card - Neon Glass Style */}
            <div className="relative overflow-hidden rounded-3xl bg-black border border-white/10 p-6 mb-8 shadow-2xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-neon-green/20 blur-[50px] rounded-full"/>
                <div className="relative z-10 flex justify-between items-center">
                    <div>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                           <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" /> Milijuli Balance
                        </p>
                        <h3 className="text-4xl font-black text-white flex items-baseline gap-1 tracking-tighter">
                           {userMT.toLocaleString()} <span className="text-lg font-bold text-neon-green">MT</span>
                        </h3>
                    </div>
                    <div className="flex gap-2">
                       <button onClick={onOpenTopUp} className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                          <Plus size={24}/>
                       </button>
                    </div>
                </div>
            </div>

            {/* Pill Tabs */}
            <div className="flex gap-3 mb-6 overflow-x-auto hide-scrollbar pb-2">
                {[
                    { id: 'orders', label: 'Orders', icon: Package },
                    { id: 'wallet', label: 'Wallet', icon: Wallet },
                    { id: 'bids', label: 'Bids', icon: Gavel },
                    { id: 'feed', label: 'Feed', icon: Activity },
                    { id: 'rewards', label: 'Loot', icon: Gift },
                    { id: 'wishlist', label: 'Saved', icon: Heart }
                ].map(tab => (
                    <button 
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold transition-all whitespace-nowrap border ${
                           activeTab === tab.id 
                           ? 'bg-gray-900 dark:bg-white text-white dark:text-black border-gray-900 dark:border-white shadow-lg' 
                           : 'bg-white dark:bg-white/5 text-gray-500 dark:text-gray-400 border-gray-200 dark:border-white/5 hover:bg-gray-100 dark:hover:bg-white/10'
                        }`}
                    >
                        <tab.icon size={14} /> {tab.label}
                    </button>
                ))}
            </div>

            {/* Tab Contents */}
            <div className="min-h-[300px] animate-in fade-in slide-in-from-bottom-4 duration-300">
            
            {activeTab === 'wallet' && (
               <div className="space-y-4">
                  <div className="flex justify-between items-center mb-2">
                     <h3 className="font-bold text-gray-900 dark:text-white text-sm">Transaction History</h3>
                     <span className="text-xs text-gray-500">{transactions?.length || 0} Records</span>
                  </div>
                  
                  {transactions?.length === 0 ? (
                     <div className="text-center py-10 text-gray-500 bg-white dark:bg-white/5 rounded-3xl border border-gray-200 dark:border-white/5 border-dashed">
                        <Wallet size={32} className="mx-auto mb-3 opacity-30" />
                        <p className="text-sm">No transactions yet.</p>
                     </div>
                  ) : (
                     transactions.map((tx: Transaction) => (
                        <div key={tx.id} className="flex justify-between items-center p-4 rounded-2xl bg-white dark:bg-[#111] border border-gray-200 dark:border-white/10 hover:border-gray-300 dark:hover:border-white/20 transition-colors">
                           <div className="flex items-center gap-4">
                              <div className={`w-10 h-10 rounded-full flex items-center justify-center border border-gray-100 dark:border-white/5 ${
                                 tx.type === 'DEPOSIT' || tx.type === 'EARN' 
                                 ? 'bg-green-500/10 text-green-500' 
                                 : 'bg-red-500/10 text-red-500'
                              }`}>
                                 {tx.type === 'DEPOSIT' || tx.type === 'EARN' ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}
                              </div>
                              <div>
                                 <p className="text-sm font-bold text-gray-900 dark:text-white">{tx.description}</p>
                                 <p className="text-[10px] text-gray-500">{new Date(tx.date).toLocaleDateString()} • {new Date(tx.date).toLocaleTimeString()}</p>
                              </div>
                           </div>
                           <div className="text-right">
                              <p className={`text-sm font-bold ${tx.type === 'DEPOSIT' || tx.type === 'EARN' ? 'text-green-600 dark:text-green-500' : 'text-gray-900 dark:text-white'}`}>
                                 {tx.amount > 0 ? '+' : ''}{tx.amount} MT
                              </p>
                              <p className="text-[10px] text-gray-500 bg-gray-100 dark:bg-white/5 px-2 py-0.5 rounded inline-block mt-1">{tx.type}</p>
                           </div>
                        </div>
                     ))
                  )}
               </div>
            )}

            {activeTab === 'orders' && (
                <div className="space-y-4">
                    {sortedOrders.length === 0 ? (
                       <div className="text-center py-10 text-gray-500 bg-white dark:bg-white/5 rounded-3xl border border-gray-200 dark:border-white/5 border-dashed">
                          <Package size={32} className="mx-auto mb-3 opacity-30" />
                          <p className="text-sm">No orders yet.</p>
                       </div>
                    ) : sortedOrders.map(order => (
                        <div key={order.id} className="flex gap-4 p-4 rounded-2xl bg-white dark:bg-[#111] border border-gray-200 dark:border-white/10 hover:border-gray-300 dark:hover:border-white/20 transition-colors group">
                            <div className="w-16 h-16 rounded-xl bg-gray-200 dark:bg-gray-800 overflow-hidden shrink-0">
                               <img src={order.product.image} className="w-full h-full object-cover"/>
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-start mb-1">
                                    <h4 className="font-bold text-sm text-gray-900 dark:text-white truncate pr-2">{order.product.title}</h4>
                                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wide border ${
                                        order.status === 'SHIPPED' ? 'bg-blue-500/10 border-blue-500/30 text-blue-500' : 
                                        order.status === 'DELIVERED' ? 'bg-green-500/10 border-green-500/30 text-green-500' :
                                        order.status === 'CONFIRMED' ? 'bg-purple-500/10 border-purple-500/30 text-purple-500' :
                                        order.status === 'CANCELLED' ? 'bg-red-500/10 border-red-500/30 text-red-500' :
                                        'bg-yellow-500/10 border-yellow-500/30 text-yellow-600 dark:text-yellow-400'
                                    }`}>
                                        {order.status}
                                    </span>
                                </div>
                                <p className="text-xs text-gray-500 mb-2">{order.date}</p>
                                <div className="flex justify-between items-center">
                                    <p className="text-sm font-bold text-gray-900 dark:text-white">Rs. {order.total.toLocaleString()}</p>
                                    <button 
                                      onClick={() => setSelectedOrder(order)}
                                      className="text-[10px] font-bold flex items-center gap-1 text-neon-blue bg-neon-blue/10 px-3 py-1.5 rounded-full hover:bg-neon-blue/20 transition-colors"
                                    >
                                       <Download size={10} /> Receipt
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {activeTab === 'bids' && (
                <div className="space-y-4">
                    {bidProducts.length === 0 ? (
                        <div className="text-center py-12 text-gray-500 bg-white dark:bg-white/5 rounded-3xl border border-gray-200 dark:border-white/5 border-dashed">
                            <Gavel size={32} className="mx-auto mb-3 opacity-30" />
                            <p className="text-sm">You haven't placed any bids yet.</p>
                            <button onClick={() => navigate('/auction')} className="mt-4 px-5 py-2 bg-black dark:bg-white text-white dark:text-black rounded-full text-xs font-bold hover:scale-105 transition-transform">Explore Auctions</button>
                        </div>
                    ) : (
                        bidProducts.map(product => (
                            <div key={product.id} className="flex gap-4 p-4 rounded-2xl bg-white dark:bg-[#111] border border-gray-200 dark:border-white/10 relative overflow-hidden group hover:border-neon-pink/50 transition-colors">
                                <div className="absolute top-0 left-0 w-1 h-full bg-neon-pink" />
                                <img src={product.image} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                                <div className="flex-1 min-w-0">
                                    <h4 className="font-bold text-sm text-gray-900 dark:text-white truncate">{product.title}</h4>
                                    <div className="flex items-center gap-2 mt-1 mb-2">
                                       <span className="text-xs text-gray-500">Current:</span>
                                       <span className="text-sm text-neon-pink font-bold">Rs. {product.currentBid}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <div className="flex items-center gap-1 text-[10px] text-gray-500 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded-md">
                                           <Clock size={10}/> Ends {new Date(product.endsAt || Date.now()).toLocaleDateString()}
                                        </div>
                                        <button 
                                           onClick={() => { setCurrentProduct(product); navigate(`/product/${product.id}`); }}
                                           className="px-3 py-1.5 bg-neon-pink text-black text-[10px] font-bold rounded-lg hover:opacity-90"
                                        >
                                           Bid Again
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}
            
            {activeTab === 'feed' && (
               <div className="space-y-4">
                  {feedProducts.length === 0 ? (
                      <div className="text-center py-12 text-gray-500 bg-white dark:bg-white/5 rounded-3xl border border-gray-200 dark:border-white/5 border-dashed">
                          <Store size={32} className="mx-auto mb-3 opacity-30" />
                          <p className="text-sm">You aren't following anyone yet.</p>
                          <button onClick={() => navigate('/thrift')} className="mt-4 px-5 py-2 bg-black dark:bg-white text-white dark:text-black rounded-full text-xs font-bold hover:scale-105 transition-transform">Find Vendors</button>
                      </div>
                  ) : (
                      <div className="grid grid-cols-2 gap-3">
                          {feedProducts.map(product => (
                              <div 
                                  key={product.id}
                                  onClick={() => { setCurrentProduct(product); navigate(`/product/${product.id}`); }}
                                  className="bg-white dark:bg-[#111] border border-gray-200 dark:border-white/10 rounded-2xl overflow-hidden cursor-pointer active:scale-95 transition-transform group"
                              >
                                  <div className="relative aspect-[4/5]">
                                     <img src={product.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                     <div className="absolute top-2 left-2 flex items-center gap-1 bg-black/60 px-2 py-1 rounded-full backdrop-blur-md border border-white/10">
                                        <img src={product.vendor.avatar} className="w-4 h-4 rounded-full"/>
                                        <span className="text-[9px] text-white font-bold">{product.vendor.name}</span>
                                     </div>
                                  </div>
                                  <div className="p-3">
                                      <h4 className="font-bold text-sm text-gray-900 dark:text-white truncate">{product.title}</h4>
                                      <p className="text-xs text-neon-pink font-bold">Rs. {product.price}</p>
                                  </div>
                              </div>
                          ))}
                      </div>
                  )}
               </div>
            )}

            {activeTab === 'rewards' && (
               <div className="space-y-4">
                  {!userRewards || userRewards.length === 0 ? (
                     <div className="text-center py-12 text-gray-500 bg-white dark:bg-white/5 rounded-3xl border border-gray-200 dark:border-white/5 border-dashed">
                        <Gift size={32} className="mx-auto mb-3 opacity-30" />
                        <p className="text-sm">No loot yet. Play arcade games!</p>
                     </div>
                  ) : (
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {userRewards.map((reward: UserReward) => (
                           <div key={reward.id} className="bg-white dark:bg-[#111] border border-gray-200 dark:border-white/10 rounded-2xl p-4 flex items-center gap-4 relative overflow-hidden group hover:border-purple-500/50 transition-colors">
                              <div className="absolute right-0 top-0 bottom-0 w-1 bg-gradient-to-b from-neon-pink to-purple-600 group-hover:w-1.5 transition-all"/>
                              <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20">
                                 <Gift size={24} className="text-purple-500 dark:text-purple-400"/>
                              </div>
                              <div className="flex-1 min-w-0">
                                 <h4 className="font-bold text-gray-900 dark:text-white text-sm">{reward.reward.name}</h4>
                                 <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{reward.reward.description}</p>
                                 <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-1">Won {reward.wonAt}</p>
                              </div>
                           </div>
                        ))}
                     </div>
                  )}
               </div>
            )}

            {activeTab === 'wishlist' && (
                <div className="space-y-4">
                    {wishlistedProducts.length === 0 ? (
                        <div className="text-center py-12 text-gray-500 bg-white dark:bg-white/5 rounded-3xl border border-gray-200 dark:border-white/5 border-dashed">
                            <Heart size={32} className="mx-auto mb-3 opacity-30" />
                            <p className="text-sm">Your wishlist is empty.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 gap-3">
                            {wishlistedProducts.map(product => (
                                <div 
                                    key={product.id}
                                    onClick={() => { setCurrentProduct(product); navigate(`/product/${product.id}`); }}
                                    className="bg-white dark:bg-[#111] border border-gray-200 dark:border-white/10 rounded-2xl overflow-hidden cursor-pointer active:scale-95 transition-transform"
                                >
                                    <div className="aspect-square relative">
                                        <img src={product.image} className="w-full h-full object-cover" />
                                        <div className="absolute top-2 right-2 p-1.5 bg-black/50 rounded-full backdrop-blur">
                                            <Heart size={12} fill="#ff00ff" className="text-neon-pink" />
                                        </div>
                                    </div>
                                    <div className="p-3">
                                        <h4 className="font-bold text-sm text-gray-900 dark:text-white truncate">{product.title}</h4>
                                        <p className="text-xs text-neon-pink font-bold">Rs. {product.price}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
            </div>

            <div className="mt-8 max-w-sm mx-auto">
                <button 
                  onClick={onLogout}
                  className="w-full py-4 rounded-xl border border-red-500/20 text-red-500 flex items-center justify-center gap-2 hover:bg-red-500/10 transition-colors font-bold text-sm"
                >
                    <LogOut size={16}/> Sign Out
                </button>
            </div>

            {/* SETTINGS MODAL */}
            {isSettingsOpen && (
              <div className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center animate-in fade-in duration-200">
                 <div className="w-full max-w-sm bg-white dark:bg-[#111] border-t sm:border border-gray-200 dark:border-white/10 rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl animate-in slide-in-from-bottom duration-300">
                    <div className="flex justify-between items-center mb-6">
                       <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2"><Settings size={20} className="text-gray-400"/> Settings</h2>
                       <button onClick={() => setIsSettingsOpen(false)} className="p-2 bg-gray-100 dark:bg-white/5 rounded-full text-gray-400 hover:text-gray-900 dark:hover:text-white"><X size={20}/></button>
                    </div>
                    
                    <div className="space-y-6">
                       <div className="space-y-3">
                          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Account</h3>
                          <div className="bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-200 dark:border-white/10 overflow-hidden">
                             <button className="w-full flex items-center justify-between p-4 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors group">
                                <span className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-3"><User size={16} className="text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white"/> Edit Profile</span>
                                <ChevronRight size={16} className="text-gray-500"/>
                             </button>
                             <div className="h-[1px] bg-gray-200 dark:bg-white/5 mx-4"/>
                             <button className="w-full flex items-center justify-between p-4 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors group">
                                <span className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-3"><Smartphone size={16} className="text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white"/> Connected Accounts</span>
                                <ChevronRight size={16} className="text-gray-500"/>
                             </button>
                          </div>
                       </div>

                       <div className="space-y-3">
                          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Preferences</h3>
                          <div className="bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-200 dark:border-white/10 overflow-hidden">
                             <div className="w-full flex items-center justify-between p-4 border-b border-gray-200 dark:border-white/5 cursor-pointer" onClick={() => setNotifications(!notifications)}>
                                <span className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-3"><Bell size={16} className="text-gray-400"/> Push Notifications</span>
                                {notifications ? <ToggleRight size={24} className="text-neon-green"/> : <ToggleLeft size={24} className="text-gray-500"/>}
                             </div>
                             <div className="w-full flex items-center justify-between p-4 border-b border-gray-200 dark:border-white/5 cursor-pointer" onClick={toggleDarkMode}>
                                <span className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-3"><Moon size={16} className="text-gray-400"/> Dark Mode</span>
                                {isDarkMode ? <ToggleRight size={24} className="text-neon-green"/> : <ToggleLeft size={24} className="text-gray-500"/>}
                             </div>
                             <div className="w-full flex items-center justify-between p-4 cursor-pointer" onClick={() => setPrivacyMode(!privacyMode)}>
                                <span className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-3"><Lock size={16} className="text-gray-400"/> Privacy Mode</span>
                                {privacyMode ? <ToggleRight size={24} className="text-neon-green"/> : <ToggleLeft size={24} className="text-gray-500"/>}
                             </div>
                          </div>
                       </div>
                    </div>

                    <div className="mt-8 text-center">
                       <p className="text-[10px] text-gray-500 dark:text-gray-600 font-mono">Milijuli v1.0.5 (Build 2025)</p>
                    </div>
                 </div>
              </div>
            )}

            {selectedOrder && (
              <ReceiptModal 
                order={selectedOrder} 
                onClose={() => setSelectedOrder(null)} 
              />
            )}
        </div>
    );
};

export default UserProfile;
