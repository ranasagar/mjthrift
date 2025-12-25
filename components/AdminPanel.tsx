import React, { useState } from 'react';
import { Users, Ban, CheckCircle, ArrowLeft, Trash2, Package, ClipboardList, MessageSquare, Coins, TrendingUp, Megaphone, Image as ImageIcon, Globe, Zap, LogOut, Shield, Search, ExternalLink, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Vendor, Product, VendorApplication, AdminMessage, Transaction, HeroSlide, ProductType, Campaign } from '../types';
import AdminChat from './AdminChat';

interface AdminPanelProps {
  vendors: Vendor[];
  products: Product[];
  applications?: VendorApplication[];
  onBanVendor: (id: string) => void;
  onVerifyVendor: (id: string) => void;
  onDeleteProduct: (id: string) => void;
  onUpdateProduct: (id: string, updates: Partial<Product>) => void;
  onApproveApplication?: (app: VendorApplication) => void;
  onRejectApplication?: (id: string) => void;
  adminMessages?: AdminMessage[];
  onReplyToVendor?: (vendorId: string, text: string) => void;
  onLogout: () => void;
  transactions?: Transaction[];
  heroSlides?: HeroSlide[];
  onAddHeroSlide?: (slide: HeroSlide) => void;
  onDeleteHeroSlide?: (id: string) => void;
  campaigns: Campaign[];
  onUpdateCampaign: (campaign: Campaign) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ 
  vendors, 
  products, 
  applications = [],
  onBanVendor, 
  onVerifyVendor, 
  onDeleteProduct,
  onUpdateProduct,
  onApproveApplication,
  onRejectApplication,
  adminMessages = [],
  onReplyToVendor,
  onLogout,
  transactions = [],
  heroSlides = [],
  onAddHeroSlide,
  onDeleteHeroSlide,
  campaigns,
  onUpdateCampaign
}) => {
  const navigate = useNavigate();
  const activeVendorsCount = vendors.filter(v => !v.isSuspended).length;
  const suspendedCount = vendors.filter(v => v.isSuspended).length;
  const pendingApps = applications.filter(a => a.status === 'PENDING');
  
  const [activeTab, setActiveTab] = useState<'users' | 'inventory' | 'applications' | 'inbox' | 'tokens' | 'marketing'>('users');
  const [marketingSubTab, setMarketingSubTab] = useState<'slides' | 'ads'>('slides');
  
  // Filter States
  const [userSearch, setUserSearch] = useState('');
  const [userStatusFilter, setUserStatusFilter] = useState<'ALL' | 'VERIFIED' | 'SUSPENDED'>('ALL');
  
  const [inventorySearch, setInventorySearch] = useState('');
  const [inventoryTypeFilter, setInventoryTypeFilter] = useState<'ALL' | 'THRIFT' | 'AUCTION'>('ALL');

  const [appSearch, setAppSearch] = useState('');

  // Marketing Form State
  const [slideForm, setSlideForm] = useState({
     title: '',
     subtitle: '',
     image: '',
     path: '/thrift',
     theme: 'pink',
     isAd: false
  });

  const [selectedVendorForChat, setSelectedVendorForChat] = useState<string | null>(null);

  // Filtered Data Logic
  const filteredVendors = vendors.filter(v => {
    const matchesSearch = v.name.toLowerCase().includes(userSearch.toLowerCase()) || 
                          v.handle.toLowerCase().includes(userSearch.toLowerCase());
    const matchesFilter = userStatusFilter === 'ALL' 
                          || (userStatusFilter === 'VERIFIED' && v.verified)
                          || (userStatusFilter === 'SUSPENDED' && v.isSuspended);
    return matchesSearch && matchesFilter;
  });

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(inventorySearch.toLowerCase()) ||
                          p.vendor.name.toLowerCase().includes(inventorySearch.toLowerCase());
    const matchesFilter = inventoryTypeFilter === 'ALL'
                          || (inventoryTypeFilter === 'THRIFT' && p.type === ProductType.THRIFT)
                          || (inventoryTypeFilter === 'AUCTION' && p.type === ProductType.AUCTION);
    return matchesSearch && matchesFilter;
  });

  const filteredApps = pendingApps.filter(a => 
    a.shopName.toLowerCase().includes(appSearch.toLowerCase()) ||
    a.realName.toLowerCase().includes(appSearch.toLowerCase())
  );

  const handleBack = () => {
    navigate('/profile');
  };

  const handleAddSlide = () => {
     if (onAddHeroSlide && slideForm.title && slideForm.image) {
        onAddHeroSlide({
           id: `s-${Date.now()}`,
           ...slideForm
        } as HeroSlide);
        setSlideForm({ title: '', subtitle: '', image: '', path: '/thrift', theme: 'pink', isAd: false });
     }
  };

  const handleBoostItem = (id: string) => {
     onUpdateProduct(id, { promotedUntil: new Date(Date.now() + 86400000).toISOString() });
     alert("Item Boosted! Revenue +100 MT recorded.");
  };

  const handleApproveAd = (campaign: Campaign) => {
     onUpdateCampaign({ ...campaign, status: 'ACTIVE' });
     alert(`Campaign Approved! ${campaign.totalCost} MT deducted.`);
  };

  const handleRejectAd = (campaign: Campaign) => {
     onUpdateCampaign({ ...campaign, status: 'REJECTED' });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 text-gray-900 dark:text-slate-200 font-sans pb-24 relative overflow-hidden transition-colors duration-500">
      
      {/* Background Gradients */}
      <div className="fixed top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-100 dark:from-indigo-900/20 via-gray-50 dark:via-slate-950 to-gray-50 dark:to-slate-950 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="p-6 flex items-center justify-between border-b border-gray-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-40 shadow-sm">
          <div className="flex items-center gap-4">
            <button onClick={handleBack} className="p-2 bg-gray-100 dark:bg-slate-800/50 hover:bg-gray-200 dark:hover:bg-slate-800 rounded-lg transition-colors border border-gray-200 dark:border-slate-700/50 text-gray-600 dark:text-slate-400 hover:text-black dark:hover:text-white">
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-xl font-bold tracking-tight flex items-center gap-2 text-gray-900 dark:text-white">
                <Shield className="text-indigo-500 dark:text-indigo-400" size={20} /> 
                Admin Portal
              </h1>
              <p className="text-xs text-gray-500 dark:text-slate-400">System Management Console</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-100 dark:bg-emerald-500/10 rounded-full border border-emerald-200 dark:border-emerald-500/20">
                <div className="w-1.5 h-1.5 bg-emerald-500 dark:bg-emerald-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
                <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 tracking-wide">ONLINE</span>
             </div>
             <button onClick={onLogout} className="p-2 text-gray-500 dark:text-slate-400 hover:text-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                <LogOut size={20} />
             </button>
          </div>
        </div>

        {/* HUD Stats */}
        <div className="p-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <HudCard 
             label="Active Vendors" 
             value={activeVendorsCount} 
             icon={Users}
             accentColor="text-indigo-600 dark:text-indigo-400"
             bgColor="bg-indigo-100 dark:bg-indigo-500/10"
          />
          <HudCard 
             label="Suspended" 
             value={suspendedCount} 
             icon={Ban}
             accentColor="text-rose-600 dark:text-rose-400"
             bgColor="bg-rose-100 dark:bg-rose-500/10"
             alert={suspendedCount > 0}
          />
          <HudCard 
             label="Pending Applications" 
             value={pendingApps.length} 
             icon={ClipboardList}
             accentColor="text-amber-600 dark:text-amber-400"
             bgColor="bg-amber-100 dark:bg-amber-500/10"
             highlight={pendingApps.length > 0}
          />
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 mb-6">
           <div className="flex gap-2 overflow-x-auto pb-2 border-b border-gray-200 dark:border-slate-800">
            {[
              { id: 'users', label: 'Users', icon: Users },
              { id: 'inventory', label: 'Inventory', icon: Package },
              { id: 'applications', label: 'Requests', icon: ClipboardList },
              { id: 'inbox', label: 'Support', icon: MessageSquare },
              { id: 'tokens', label: 'Economy', icon: Coins },
              { id: 'marketing', label: 'Marketing', icon: Megaphone },
            ].map(tab => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 text-sm font-medium rounded-lg flex items-center gap-2 transition-all ${
                   activeTab === tab.id 
                   ? 'bg-white dark:bg-slate-800 text-gray-900 dark:text-white shadow-sm ring-1 ring-gray-200 dark:ring-slate-700' 
                   : 'text-gray-500 dark:text-slate-400 hover:text-black dark:hover:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-800/50'
                }`}
              >
                <tab.icon size={16} className={activeTab === tab.id ? 'text-indigo-500 dark:text-indigo-400' : 'opacity-70'} />
                {tab.label}
              </button>
            ))}
           </div>
        </div>

        {/* Content Area */}
        <div className="px-6 pb-20 min-h-[500px]">
          
          {/* USERS TAB */}
          {activeTab === 'users' && (
            <div className="animate-in fade-in duration-300">
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                 <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input 
                       value={userSearch}
                       onChange={(e) => setUserSearch(e.target.value)}
                       placeholder="Search users by name or handle..."
                       className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-slate-900/50 border border-gray-200 dark:border-slate-800 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500/50 outline-none"
                    />
                 </div>
                 <select 
                    value={userStatusFilter}
                    onChange={(e) => setUserStatusFilter(e.target.value as any)}
                    className="px-4 py-2.5 bg-white dark:bg-slate-900/50 border border-gray-200 dark:border-slate-800 rounded-xl text-sm outline-none cursor-pointer"
                 >
                    <option value="ALL">All Status</option>
                    <option value="VERIFIED">Verified Only</option>
                    <option value="SUSPENDED">Suspended Only</option>
                 </select>
              </div>

              <div className="bg-white dark:bg-slate-900/50 border border-gray-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm backdrop-blur-sm">
                 <table className="w-full text-left text-sm">
                    <thead className="bg-gray-50 dark:bg-slate-800/50 border-b border-gray-200 dark:border-slate-800 text-gray-500 dark:text-slate-400 uppercase text-xs font-semibold">
                       <tr>
                          <th className="px-6 py-4">User</th>
                          <th className="px-6 py-4">Stats</th>
                          <th className="px-6 py-4">Status</th>
                          <th className="px-6 py-4 text-right">Actions</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
                       {filteredVendors.map(vendor => (
                          <tr key={vendor.id} className="hover:bg-gray-50 dark:hover:bg-slate-800/30 transition-colors">
                             <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                   <img src={vendor.avatar} className="w-10 h-10 rounded-full object-cover bg-gray-200" />
                                   <div>
                                      <p className="font-bold text-gray-900 dark:text-white flex items-center gap-1">
                                         {vendor.name}
                                         {vendor.verified && <CheckCircle size={14} className="text-blue-500" fill="currentColor" color="white"/>}
                                      </p>
                                      <p className="text-gray-500 text-xs">{vendor.handle}</p>
                                   </div>
                                </div>
                             </td>
                             <td className="px-6 py-4 text-gray-600 dark:text-slate-300">
                                <p>{vendor.followers.toLocaleString()} followers</p>
                                <p className="text-xs text-gray-500">Rating: {vendor.rating} ★</p>
                             </td>
                             <td className="px-6 py-4">
                                {vendor.isSuspended ? (
                                   <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-rose-100 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 rounded-md text-xs font-bold border border-rose-200 dark:border-rose-500/20">
                                      <Ban size={12} /> SUSPENDED
                                   </span>
                                ) : (
                                   <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-md text-xs font-bold border border-emerald-200 dark:border-emerald-500/20">
                                      <CheckCircle size={12} /> ACTIVE
                                   </span>
                                )}
                             </td>
                             <td className="px-6 py-4 text-right">
                                <div className="flex items-center justify-end gap-2">
                                   <button 
                                      onClick={() => onVerifyVendor(vendor.id)}
                                      className={`p-2 rounded-lg transition-colors ${vendor.verified ? 'text-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'text-gray-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20'}`}
                                      title="Toggle Verified"
                                   >
                                      <CheckCircle size={18} />
                                   </button>
                                   <button 
                                      onClick={() => onBanVendor(vendor.id)}
                                      className={`p-2 rounded-lg transition-colors ${vendor.isSuspended ? 'text-rose-500 bg-rose-50 dark:bg-rose-900/20' : 'text-gray-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20'}`}
                                      title="Suspend User"
                                   >
                                      <Ban size={18} />
                                   </button>
                                </div>
                             </td>
                          </tr>
                       ))}
                    </tbody>
                 </table>
              </div>
            </div>
          )}

          {/* INVENTORY TAB */}
          {activeTab === 'inventory' && (
             <div className="animate-in fade-in duration-300">
                <div className="flex gap-4 mb-6">
                   <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                      <input 
                         value={inventorySearch}
                         onChange={(e) => setInventorySearch(e.target.value)}
                         placeholder="Search items..."
                         className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-slate-900/50 border border-gray-200 dark:border-slate-800 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500/50 outline-none"
                      />
                   </div>
                   <select 
                      value={inventoryTypeFilter}
                      onChange={(e) => setInventoryTypeFilter(e.target.value as any)}
                      className="px-4 py-2.5 bg-white dark:bg-slate-900/50 border border-gray-200 dark:border-slate-800 rounded-xl text-sm outline-none cursor-pointer"
                   >
                      <option value="ALL">All Items</option>
                      <option value="THRIFT">Fixed Price</option>
                      <option value="AUCTION">Auctions</option>
                   </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                 {filteredProducts.map(p => (
                     <div key={p.id} className="bg-white dark:bg-slate-900/50 border border-gray-200 dark:border-slate-800 rounded-xl p-4 flex gap-4 group">
                        <img src={p.image} className="w-20 h-20 bg-gray-200 rounded-lg object-cover" />
                        <div className="flex-1 min-w-0">
                           <h4 className="font-bold text-gray-900 dark:text-slate-200 text-sm truncate">{p.title}</h4>
                           <p className="text-xs text-gray-500 dark:text-slate-400 mb-1">by {p.vendor.name}</p>
                           <p className="font-bold text-indigo-500 text-sm">Rs. {p.price.toLocaleString()}</p>
                           
                           <div className="flex gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button onClick={() => onDeleteProduct(p.id)} className="p-1.5 bg-rose-100 dark:bg-rose-900/30 text-rose-600 rounded hover:bg-rose-200 dark:hover:bg-rose-900/50 text-xs flex items-center gap-1 font-bold">
                                 <Trash2 size={12}/> Delete
                              </button>
                              <button onClick={() => handleBoostItem(p.id)} className="p-1.5 bg-amber-100 dark:bg-amber-900/30 text-amber-600 rounded hover:bg-amber-200 dark:hover:bg-amber-900/50 text-xs flex items-center gap-1 font-bold">
                                 <Zap size={12}/> Boost
                              </button>
                           </div>
                        </div>
                        {p.promotedUntil && new Date(p.promotedUntil) > new Date() && (
                           <div className="absolute top-2 right-2 text-amber-500"><Zap size={16} fill="currentColor"/></div>
                        )}
                     </div>
                 ))}
                </div>
             </div>
          )}

          {/* APPLICATIONS TAB */}
          {activeTab === 'applications' && (
             <div className="animate-in fade-in duration-300 space-y-4">
                <input 
                   value={appSearch}
                   onChange={(e) => setAppSearch(e.target.value)}
                   placeholder="Search applications..."
                   className="w-full pl-4 pr-4 py-2.5 bg-white dark:bg-slate-900/50 border border-gray-200 dark:border-slate-800 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500/50 outline-none mb-4"
                />
                
                {filteredApps.length === 0 ? (
                   <div className="text-center py-20 text-gray-500">No pending applications.</div>
                ) : (
                   filteredApps.map(app => (
                      <div key={app.id} className="bg-white dark:bg-slate-900/50 border border-gray-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
                         <div className="flex justify-between items-start mb-4">
                            <div>
                               <h3 className="text-lg font-bold text-gray-900 dark:text-white">{app.shopName}</h3>
                               <p className="text-sm text-gray-500 dark:text-slate-400">Applicant: {app.realName}</p>
                               <p className="text-xs font-mono text-indigo-500 mt-1">@{app.handle}</p>
                            </div>
                            <div className="flex gap-2">
                               {onRejectApplication && (
                                  <button onClick={() => onRejectApplication(app.id)} className="px-4 py-2 bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-slate-300 font-bold rounded-lg text-xs hover:bg-rose-100 hover:text-rose-600 transition-colors">
                                     Reject
                                  </button>
                               )}
                               {onApproveApplication && (
                                  <button onClick={() => onApproveApplication(app)} className="px-4 py-2 bg-indigo-600 text-white font-bold rounded-lg text-xs hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-500/20">
                                     Approve Vendor
                                  </button>
                               )}
                            </div>
                         </div>
                         
                         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                            <div className="p-3 bg-gray-50 dark:bg-slate-950/50 rounded-lg border border-gray-200 dark:border-slate-800">
                               <p className="text-[10px] uppercase font-bold text-gray-500 mb-2">ID Card</p>
                               <img src={app.idCardUrl} className="w-full h-24 object-cover rounded bg-gray-200 cursor-pointer hover:opacity-80" onClick={() => window.open(app.idCardUrl, '_blank')} />
                            </div>
                            <div className="p-3 bg-gray-50 dark:bg-slate-950/50 rounded-lg border border-gray-200 dark:border-slate-800">
                               <p className="text-[10px] uppercase font-bold text-gray-500 mb-2">QR Code</p>
                               <img src={app.qrCodeUrl} className="w-full h-24 object-cover rounded bg-gray-200 cursor-pointer hover:opacity-80" onClick={() => window.open(app.qrCodeUrl, '_blank')} />
                            </div>
                            <div className="col-span-2 p-3 bg-gray-50 dark:bg-slate-950/50 rounded-lg border border-gray-200 dark:border-slate-800">
                               <p className="text-[10px] uppercase font-bold text-gray-500 mb-1">Bank Info</p>
                               <p className="text-sm font-mono text-gray-900 dark:text-white">{app.bankInfo || 'Not provided'}</p>
                               <p className="text-[10px] text-gray-400 mt-2">Submitted: {app.submittedAt}</p>
                            </div>
                         </div>
                      </div>
                   ))
                )}
             </div>
          )}

          {/* SUPPORT TAB */}
          {activeTab === 'inbox' && (
             <div className="animate-in fade-in duration-300 grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
                <div className="bg-white dark:bg-slate-900/50 border border-gray-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col">
                   <div className="p-4 border-b border-gray-200 dark:border-slate-800 font-bold text-sm">Vendor Messages</div>
                   <div className="flex-1 overflow-y-auto">
                      {vendors.map(v => (
                         <div 
                            key={v.id} 
                            onClick={() => setSelectedVendorForChat(v.id)}
                            className={`p-4 flex items-center gap-3 cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-800/50 border-b border-gray-100 dark:border-slate-800/50 ${v.id === selectedVendorForChat ? 'bg-indigo-50 dark:bg-indigo-900/20' : ''}`}
                         >
                            <img src={v.avatar} className="w-10 h-10 rounded-full object-cover" />
                            <div>
                               <p className="text-sm font-bold text-gray-900 dark:text-white">{v.name}</p>
                               <p className="text-xs text-gray-500">@{v.handle}</p>
                            </div>
                         </div>
                      ))}
                   </div>
                </div>
                <div className="lg:col-span-2">
                   {selectedVendorForChat ? (
                      <AdminChat 
                         title={`Support: ${vendors.find(v => v.id === selectedVendorForChat)?.name}`}
                         messages={adminMessages?.filter(m => m.vendorId === selectedVendorForChat) || []}
                         currentUserId="ADMIN"
                         onSendMessage={(text) => onReplyToVendor && onReplyToVendor(selectedVendorForChat, text)}
                      />
                   ) : (
                      <div className="h-full flex items-center justify-center text-gray-500 bg-white dark:bg-slate-900/50 border border-gray-200 dark:border-slate-800 rounded-2xl">
                         Select a vendor to chat
                      </div>
                   )}
                </div>
             </div>
          )}

          {/* ECONOMY TAB */}
          {activeTab === 'tokens' && (
             <div className="animate-in fade-in duration-300">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Token Economics</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                   <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-6 text-white shadow-lg">
                      <p className="text-indigo-200 text-xs font-bold uppercase tracking-widest mb-1">Total Circulation</p>
                      <h2 className="text-4xl font-black mb-4">1,254,300 MT</h2>
                      <div className="flex gap-4">
                         <div>
                            <p className="text-2xl font-bold">45%</p>
                            <p className="text-[10px] opacity-70">User Wallets</p>
                         </div>
                         <div>
                            <p className="text-2xl font-bold">30%</p>
                            <p className="text-[10px] opacity-70">Escrow</p>
                         </div>
                         <div>
                            <p className="text-2xl font-bold">25%</p>
                            <p className="text-[10px] opacity-70">Treasury</p>
                         </div>
                      </div>
                   </div>
                   
                   <div className="bg-white dark:bg-slate-900/50 border border-gray-200 dark:border-slate-800 rounded-2xl p-6">
                      <h3 className="font-bold text-gray-900 dark:text-white mb-4">Recent Transactions</h3>
                      <div className="space-y-3">
                         {transactions.slice(0, 5).map((tx, i) => (
                            <div key={i} className="flex justify-between items-center text-sm">
                               <div className="flex items-center gap-2">
                                  <div className={`w-2 h-2 rounded-full ${tx.amount > 0 ? 'bg-green-500' : 'bg-red-500'}`} />
                                  <span className="text-gray-600 dark:text-slate-300">{tx.description}</span>
                               </div>
                               <span className={`font-mono font-bold ${tx.amount > 0 ? 'text-green-600 dark:text-green-400' : 'text-gray-900 dark:text-white'}`}>
                                  {tx.amount > 0 ? '+' : ''}{tx.amount}
                               </span>
                            </div>
                         ))}
                      </div>
                   </div>
                </div>
             </div>
          )}

          {/* MARKETING TAB */}
          {activeTab === 'marketing' && (
             <div className="animate-in fade-in duration-300">
                <div className="flex gap-4 mb-6">
                   <button 
                      onClick={() => setMarketingSubTab('slides')}
                      className={`px-4 py-2 text-sm font-bold rounded-full transition-all ${marketingSubTab === 'slides' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' : 'bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-slate-400'}`}
                   >
                      Hero Slides (Internal)
                   </button>
                   <button 
                      onClick={() => setMarketingSubTab('ads')}
                      className={`px-4 py-2 text-sm font-bold rounded-full transition-all ${marketingSubTab === 'ads' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' : 'bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-slate-400'}`}
                   >
                      Ad Requests ({campaigns.filter(c => c.status === 'PENDING').length})
                   </button>
                </div>

                {marketingSubTab === 'slides' ? (
                   <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <div className="lg:col-span-2 space-y-6">
                         <div className="bg-white dark:bg-slate-900/50 p-6 rounded-2xl border border-gray-200 dark:border-slate-800">
                            <h3 className="font-bold text-gray-900 dark:text-white mb-4">Add New Slide</h3>
                            <div className="space-y-4">
                               <div className="grid grid-cols-2 gap-4">
                                  <input 
                                     value={slideForm.title} 
                                     onChange={e => setSlideForm({...slideForm, title: e.target.value})}
                                     placeholder="Title (e.g. SUMMER SALE)" 
                                     className="p-3 bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-slate-800 rounded-xl text-sm outline-none"
                                  />
                                  <input 
                                     value={slideForm.subtitle} 
                                     onChange={e => setSlideForm({...slideForm, subtitle: e.target.value})}
                                     placeholder="Subtitle" 
                                     className="p-3 bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-slate-800 rounded-xl text-sm outline-none"
                                  />
                               </div>
                               <input 
                                  value={slideForm.image} 
                                  onChange={e => setSlideForm({...slideForm, image: e.target.value})}
                                  placeholder="Image URL" 
                                  className="w-full p-3 bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-slate-800 rounded-xl text-sm outline-none"
                               />
                               <div className="flex gap-4">
                                  <input 
                                     value={slideForm.path} 
                                     onChange={e => setSlideForm({...slideForm, path: e.target.value})}
                                     placeholder="Link Path (e.g. /shop/v1)" 
                                     className="flex-1 p-3 bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-slate-800 rounded-xl text-sm outline-none"
                                  />
                                  <select 
                                     value={slideForm.theme}
                                     onChange={e => setSlideForm({...slideForm, theme: e.target.value})}
                                     className="p-3 bg-gray-50 dark:bg-black/50 border border-gray-200 dark:border-slate-800 rounded-xl text-sm outline-none"
                                  >
                                     <option value="pink">Pink Theme</option>
                                     <option value="blue">Blue Theme</option>
                                     <option value="green">Green Theme</option>
                                     <option value="purple">Purple Theme</option>
                                     <option value="orange">Orange Theme</option>
                                  </select>
                               </div>
                               <button 
                                  onClick={handleAddSlide}
                                  className="w-full py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-500 transition-colors"
                               >
                                  Publish Slide
                               </button>
                            </div>
                         </div>
                      </div>
                      
                      <div className="space-y-4">
                         <h3 className="font-bold text-gray-900 dark:text-white">Active Slides</h3>
                         {heroSlides.map(slide => (
                            <div key={slide.id} className="relative group rounded-xl overflow-hidden border border-gray-200 dark:border-slate-800">
                               <img src={slide.image} className="w-full h-32 object-cover" />
                               <div className="absolute inset-0 bg-black/60 flex flex-col justify-center items-center text-center p-4">
                                  <p className="font-bold text-white">{slide.title}</p>
                                  <p className="text-xs text-gray-300">{slide.subtitle}</p>
                               </div>
                               <button 
                                  onClick={() => onDeleteHeroSlide && onDeleteHeroSlide(slide.id)}
                                  className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                               >
                                  <Trash2 size={14}/>
                               </button>
                            </div>
                         ))}
                      </div>
                   </div>
                ) : (
                   <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {campaigns.length === 0 ? (
                         <div className="lg:col-span-2 text-center py-20 bg-gray-50 dark:bg-slate-900/30 rounded-3xl border border-dashed border-gray-200 dark:border-slate-800">
                            <Megaphone size={32} className="mx-auto mb-4 text-gray-400" />
                            <p className="text-gray-500">No ad campaigns submitted yet.</p>
                         </div>
                      ) : (
                         campaigns.map(ad => (
                            <div key={ad.id} className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm relative overflow-hidden">
                               {ad.status === 'PENDING' && <div className="absolute top-0 right-0 px-3 py-1 bg-amber-500 text-white text-[10px] font-bold rounded-bl-xl shadow-lg">PENDING REVIEW</div>}
                               {ad.status === 'ACTIVE' && <div className="absolute top-0 right-0 px-3 py-1 bg-green-500 text-white text-[10px] font-bold rounded-bl-xl shadow-lg animate-pulse">ACTIVE</div>}
                               {ad.status === 'REJECTED' && <div className="absolute top-0 right-0 px-3 py-1 bg-red-500 text-white text-[10px] font-bold rounded-bl-xl shadow-lg">REJECTED</div>}
                               
                               <div className="flex gap-4 mb-4">
                                  <img src={ad.productImage} className="w-16 h-16 rounded-lg object-cover bg-gray-200" />
                                  <div>
                                     <h3 className="font-bold text-gray-900 dark:text-white">{ad.productTitle}</h3>
                                     <div className="flex items-center gap-2 mt-1">
                                        <div className="flex items-center gap-1 text-[10px] bg-blue-100 text-blue-600 px-2 py-0.5 rounded font-bold"><Globe size={10}/> {ad.placement}</div>
                                        <span className="text-xs text-gray-500 dark:text-gray-400">by {vendors.find(v => v.id === ad.vendorId)?.name || 'Unknown'}</span>
                                     </div>
                                  </div>
                               </div>

                               <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-gray-50 dark:bg-slate-950/50 rounded-xl border border-gray-200 dark:border-slate-800/50">
                                  <div>
                                     <p className="text-[10px] uppercase font-bold text-gray-500">Budget</p>
                                     <p className="text-sm font-bold text-gray-900 dark:text-white">{ad.dailyBudget} MT/day</p>
                                  </div>
                                  <div>
                                     <p className="text-[10px] uppercase font-bold text-gray-500">Duration</p>
                                     <p className="text-sm font-bold text-gray-900 dark:text-white">{ad.duration} Days</p>
                                  </div>
                                  <div>
                                     <p className="text-[10px] uppercase font-bold text-gray-500">Total Spend</p>
                                     <p className="text-sm font-bold text-indigo-600 dark:text-indigo-400">{ad.totalCost} MT</p>
                                  </div>
                               </div>

                               {ad.status === 'PENDING' && (
                                  <div className="flex gap-3">
                                     <button onClick={() => handleRejectAd(ad)} className="flex-1 py-2 bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-slate-300 rounded-lg text-xs font-bold hover:bg-gray-200">Reject</button>
                                     <button 
                                        onClick={() => handleApproveAd(ad)} 
                                        className="flex-1 py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold hover:bg-indigo-500 shadow-lg shadow-indigo-500/20"
                                     >
                                        Approve & Charge
                                     </button>
                                  </div>
                               )}
                            </div>
                         ))
                      )}
                   </div>
                )}
             </div>
          )}

        </div>
      </div>
    </div>
  );
};

const HudCard = ({ label, value, icon: Icon, alert, highlight, accentColor, bgColor }: any) => (
  <div className={`p-5 rounded-2xl border transition-all ${alert ? 'bg-rose-50 dark:bg-rose-950/10 border-rose-200 dark:border-rose-900/30' : highlight ? 'bg-amber-50 dark:bg-amber-950/10 border-amber-200 dark:border-amber-900/30' : 'bg-white dark:bg-slate-900/50 border-gray-200 dark:border-slate-800'}`}>
     <div className="flex justify-between items-start">
        <div>
           <p className={`text-xs font-bold uppercase tracking-wider mb-2 ${accentColor || 'text-gray-500 dark:text-slate-500'}`}>{label}</p>
           <p className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
              {value < 10 ? `0${value}` : value}
           </p>
        </div>
        <div className={`p-3 rounded-xl ${bgColor || 'bg-gray-100 dark:bg-slate-800'} ${accentColor || 'text-gray-400 dark:text-slate-400'}`}>
           <Icon size={20} />
        </div>
     </div>
  </div>
);

export default AdminPanel;