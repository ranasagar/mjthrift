
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Gavel, Clock, Search, TrendingUp, ArrowDownUp, Flame } from 'lucide-react';
import { Product, ProductType } from '../types';

interface AuctionFeedProps {
  setCurrentProduct: (product: Product) => void;
  products: Product[];
}

const AuctionFeed: React.FC<AuctionFeedProps> = ({ setCurrentProduct, products }) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'ENDING_SOON' | 'MOST_BIDS' | 'PRICE_LOW' | 'PRICE_HIGH'>('ENDING_SOON');

  // Filter & Sort Logic
  const filteredAuctions = useMemo(() => {
    let items = products.filter(p => p.type === ProductType.AUCTION);

    // Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      items = items.filter(p => 
        p.title.toLowerCase().includes(q) || 
        p.vendor.name.toLowerCase().includes(q)
      );
    }

    // Sort
    return items.sort((a, b) => {
      if (sortBy === 'ENDING_SOON') {
        const timeA = new Date(a.endsAt || Date.now()).getTime();
        const timeB = new Date(b.endsAt || Date.now()).getTime();
        return timeA - timeB;
      } else if (sortBy === 'MOST_BIDS') {
        return (b.bids || 0) - (a.bids || 0);
      } else if (sortBy === 'PRICE_LOW') {
        return (a.currentBid || 0) - (b.currentBid || 0);
      } else if (sortBy === 'PRICE_HIGH') {
        return (b.currentBid || 0) - (a.currentBid || 0);
      }
      return 0;
    });
  }, [products, searchQuery, sortBy]);

  return (
    <div className="pb-32 pt-4 px-4 min-h-screen bg-gray-50 dark:bg-[#050505] max-w-7xl mx-auto transition-colors duration-300 pt-safe-top">
       
       {/* Header Section */}
       <div className="flex flex-col gap-4 mb-6">
          <div className="flex items-center justify-between">
             <div className="flex items-center gap-3">
                <button onClick={() => navigate('/profile')} className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-purple to-blue-500 p-[2px]">
                  <div className="w-full h-full rounded-full bg-black overflow-hidden">
                     <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" className="w-full h-full object-cover" />
                  </div>
                </button>
                <div>
                    <h1 className="text-2xl font-bold flex items-center gap-2 text-gray-900 dark:text-white">
                        Auction Hall
                    </h1>
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Real-Time Bidding</p>
                </div>
             </div>
             <div className="flex items-center gap-2 text-xs font-bold bg-red-500/10 text-red-500 px-3 py-1 rounded-full border border-red-500/20 animate-pulse">
                <span className="w-2 h-2 rounded-full bg-red-500" /> LIVE
             </div>
          </div>

          {/* Search & Filter Bar */}
          <div className="flex gap-2">
             <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input 
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                   placeholder="Search auctions..."
                   className="w-full bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-gray-900 dark:text-white focus:border-neon-pink outline-none transition-all focus:bg-white dark:focus:bg-white/10"
                />
             </div>
             
             {/* Sort Select */}
             <div className="relative">
                <select 
                   value={sortBy}
                   onChange={(e) => setSortBy(e.target.value as any)}
                   className="appearance-none bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl pl-3 pr-8 py-2.5 text-xs font-bold text-gray-900 dark:text-white focus:border-neon-pink outline-none h-full cursor-pointer"
                >
                   <option value="ENDING_SOON">Ending Soon</option>
                   <option value="MOST_BIDS">Most Active</option>
                   <option value="PRICE_LOW">Lowest Price</option>
                   <option value="PRICE_HIGH">Highest Price</option>
                </select>
                <div className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                   <ArrowDownUp size={14} />
                </div>
             </div>
          </div>
       </div>

       {filteredAuctions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
             <div className="w-20 h-20 bg-gray-100 dark:bg-white/5 rounded-full flex items-center justify-center mb-4 border border-dashed border-gray-300 dark:border-white/20">
                <Gavel size={32} className="text-gray-400" />
             </div>
             <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">No Active Auctions</h3>
             <p className="text-gray-500 text-sm max-w-xs">Check back later for new drops or adjust your search filters.</p>
             <button onClick={() => { setSearchQuery(''); setSortBy('ENDING_SOON'); }} className="mt-4 text-neon-pink text-xs font-bold uppercase tracking-widest hover:underline">Clear Filters</button>
          </div>
       ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {filteredAuctions.map((p) => (
                <div 
                  key={p.id} 
                  onClick={() => { setCurrentProduct(p); navigate(`/product/${p.id}`); }}
                  className="bg-white dark:bg-[#111] border border-gray-200 dark:border-white/10 rounded-2xl overflow-hidden cursor-pointer group shadow-lg hover:shadow-neon-pink/10 transition-all duration-300 hover:-translate-y-1"
                >
                   <div className="relative aspect-video overflow-hidden">
                      <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      
                      {/* Overlay Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 opacity-80" />

                      {/* Timer Badge */}
                      <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2.5 py-1.5 rounded-lg text-xs font-bold text-white border border-white/10 flex items-center gap-1.5">
                         <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                         <span className="font-mono">
                            {Math.max(0, Math.floor(((new Date(p.endsAt || Date.now()).getTime() - Date.now()) / (1000 * 60 * 60))))}h left
                         </span>
                      </div>

                      {/* Bids Badge */}
                      <div className="absolute top-3 left-3 bg-white/10 backdrop-blur-md px-2.5 py-1.5 rounded-lg text-[10px] font-bold text-white border border-white/10 flex items-center gap-1">
                         <TrendingUp size={12} className="text-neon-green" /> {p.bids} Bids
                      </div>

                      <div className="absolute bottom-3 left-3 right-3">
                         <h3 className="text-lg font-bold text-white leading-tight drop-shadow-md line-clamp-1">{p.title}</h3>
                         <div className="flex items-center gap-1 text-[10px] text-gray-300 mt-1">
                            <span className="opacity-70">Seller:</span>
                            <span className="font-bold text-white">{p.vendor.name}</span>
                            {p.vendor.verified && <span className="text-blue-400">✓</span>}
                         </div>
                      </div>
                   </div>

                   <div className="p-4 flex justify-between items-center bg-white dark:bg-[#111]">
                      <div>
                         <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-0.5">Current Bid</p>
                         <p className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-neon-pink to-purple-500">
                            Rs. {p.currentBid?.toLocaleString()}
                         </p>
                      </div>
                      <button className="px-6 py-2.5 bg-gray-900 dark:bg-white text-white dark:text-black font-bold text-xs rounded-xl hover:scale-105 active:scale-95 transition-transform flex items-center gap-2 shadow-lg">
                         <Gavel size={14} /> Bid Now
                      </button>
                   </div>
                   
                   {/* Progress Bar for Popularity */}
                   {(p.bids || 0) > 10 && (
                      <div className="h-1 w-full bg-gray-100 dark:bg-white/5">
                         <div 
                            className="h-full bg-gradient-to-r from-neon-pink to-purple-500" 
                            style={{ width: `${Math.min(100, (p.bids || 0) * 2)}%` }} 
                         />
                      </div>
                   )}
                </div>
             ))}
          </div>
       )}
    </div>
  );
};

export default AuctionFeed;
