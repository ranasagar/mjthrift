
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Store, ChevronRight, Star, MapPin, Search, Filter, SlidersHorizontal, X, ArrowDownUp, Tag, Loader } from 'lucide-react';
import { Vendor, Product } from '../types';
import ProductCard from './ProductCard';
import ProductDetail from './ProductDetail';
import { CATEGORIES } from '../constants';

interface ThriftFeedProps {
  vendors: Vendor[];
  products: Product[];
  onProductClick: (product: Product) => void;
  addToCart: (p: Product, discount?: number) => void;
  toggleWishlist: (id: string) => void;
  wishlist: string[];
  addToast: (msg: string, type: any) => void;
  onCreateOrder: (p: Product) => void;
  onBid: (p: Product, amount: number) => void;
  userMT: number;
}

const ThriftFeed: React.FC<ThriftFeedProps> = ({ 
  vendors, 
  products, 
  onProductClick,
  addToCart,
  toggleWishlist,
  wishlist,
  addToast,
  onCreateOrder,
  onBid,
  userMT
}) => {
  const navigate = useNavigate();
  
  // -- Local State --
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // -- Filter State --
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<'NEW' | 'PRICE_ASC' | 'PRICE_DESC'>('NEW');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000]);
  
  // -- Pagination State --
  const [visibleCount, setVisibleCount] = useState(12);

  // -- Derived Data --
  const activeVendors = useMemo(() => 
    vendors.filter(v => !v.isSuspended).sort((a, b) => b.rating - a.rating),
  [vendors]);

  const filteredProducts = useMemo(() => {
    let filtered = products.filter(p => !p.vendor.isSuspended);

    // 1. Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(q) || 
        p.vendor.name.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q))
      );
    }

    // 2. Category
    if (selectedCategory !== 'All') {
       filtered = filtered.filter(p => 
          (p as any).category === selectedCategory || 
          p.title.includes(selectedCategory) || 
          p.description?.includes(selectedCategory)
       );
    }

    // 3. Price
    filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // 4. Sort
    if (sortBy === 'PRICE_ASC') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'PRICE_DESC') {
      filtered.sort((a, b) => b.price - a.price);
    } else {
      // NEW (Default) - prioritize Promoted, then ID/Date
      filtered.sort((a, b) => {
         const aPromo = a.promotedUntil && new Date(a.promotedUntil).getTime() > Date.now() ? 1 : 0;
         const bPromo = b.promotedUntil && new Date(b.promotedUntil).getTime() > Date.now() ? 1 : 0;
         return bPromo - aPromo || b.id.localeCompare(a.id);
      });
    }

    return filtered;
  }, [products, searchQuery, selectedCategory, priceRange, sortBy]);

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 12);
  };

  const handleProductSelect = (product: Product) => {
      setSelectedProduct(product);
      // Optional: keep global state in sync if needed, though this modal is local
      onProductClick(product);
  };

  // Group by Vendor for the feed view
  const feedContent = useMemo(() => {
     // If searching or filtering deeply, show a Flat Grid instead of Vendor rows
     if (searchQuery || selectedCategory !== 'All' || sortBy !== 'NEW') {
        return { type: 'GRID', items: filteredProducts.slice(0, visibleCount) };
     }

     // Default View: Group by Vendor
     // Pagination logic for grouped view is complex, so we just limit the number of vendors shown initially
     const vendorGroups = activeVendors.map(vendor => ({
        vendor,
        items: filteredProducts.filter(p => p.vendor.id === vendor.id)
     })).filter(g => g.items.length > 0);

     return { type: 'FEED', items: vendorGroups.slice(0, Math.ceil(visibleCount / 2)) }; // Roughly map item count to vendor rows
  }, [filteredProducts, activeVendors, searchQuery, selectedCategory, sortBy, visibleCount]);

  const totalItems = filteredProducts.length;
  const hasMore = searchQuery || selectedCategory !== 'All' 
      ? visibleCount < totalItems 
      : Math.ceil(visibleCount / 2) < activeVendors.length;

  return (
    <div className="pb-24 pt-safe-top min-h-screen bg-gray-50 dark:bg-[#050505] animate-in fade-in duration-500 max-w-7xl mx-auto transition-colors duration-300">
      
      {/* Header & Search */}
      <div className="sticky top-0 z-30 bg-white/80 dark:bg-[#050505]/80 backdrop-blur-xl border-b border-gray-200 dark:border-white/5 pb-2">
        <div className="px-4 pt-4 pb-2 flex items-center justify-between">
          <div>
             <h1 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
               <Store className="text-neon-green" size={20} /> Thrift Mall
             </h1>
             <p className="text-[10px] text-gray-500 dark:text-gray-400 uppercase tracking-widest">Verified Vintage & Streetwear</p>
          </div>
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className={`p-2 rounded-full border transition-all ${showFilters ? 'bg-neon-pink text-black border-neon-pink' : 'bg-gray-100 dark:bg-white/5 border-gray-200 dark:border-white/10 text-gray-600 dark:text-white'}`}
          >
             <SlidersHorizontal size={18} />
          </button>
        </div>

        {/* Search Input */}
        <div className="px-4 mb-3">
           <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input 
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 placeholder="Search items, brands, or shops..."
                 className="w-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-gray-900 dark:text-white focus:border-neon-pink outline-none transition-all placeholder:text-gray-500"
              />
              {searchQuery && (
                 <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
                    <X size={14}/>
                 </button>
              )}
           </div>
        </div>

        {/* Category Pills */}
        <div className="px-4 pb-2 flex gap-2 overflow-x-auto hide-scrollbar">
           <button 
              onClick={() => setSelectedCategory('All')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-all whitespace-nowrap ${selectedCategory === 'All' ? 'bg-white dark:bg-white text-black border-white' : 'bg-transparent text-gray-500 border-gray-200 dark:border-white/20'}`}
           >
              All
           </button>
           {CATEGORIES.map(cat => (
              <button 
                 key={cat}
                 onClick={() => setSelectedCategory(cat)}
                 className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-all whitespace-nowrap ${selectedCategory === cat ? 'bg-white dark:bg-white text-black border-white' : 'bg-transparent text-gray-500 border-gray-200 dark:border-white/20'}`}
              >
                 {cat}
              </button>
           ))}
        </div>

        {/* Expanded Filters Drawer */}
        {showFilters && (
           <div className="px-4 py-4 bg-gray-50 dark:bg-white/5 border-t border-gray-200 dark:border-white/5 animate-in slide-in-from-top-2">
              <div className="space-y-4">
                 <div>
                    <label className="text-xs font-bold text-gray-500 uppercase block mb-2">Sort By</label>
                    <div className="flex gap-2">
                       {[
                          { id: 'NEW', label: 'Newest', icon: Star },
                          { id: 'PRICE_ASC', label: 'Price: Low to High', icon: ArrowDownUp },
                          { id: 'PRICE_DESC', label: 'Price: High to Low', icon: ArrowDownUp },
                       ].map(opt => (
                          <button 
                             key={opt.id}
                             onClick={() => setSortBy(opt.id as any)}
                             className={`flex-1 py-2 rounded-lg text-[10px] font-bold border flex items-center justify-center gap-1 transition-all ${sortBy === opt.id ? 'bg-neon-blue/10 border-neon-blue text-neon-blue' : 'bg-white dark:bg-black border-gray-200 dark:border-white/10 text-gray-500'}`}
                          >
                             <opt.icon size={12}/> {opt.label}
                          </button>
                       ))}
                    </div>
                 </div>
                 
                 <div>
                    <label className="text-xs font-bold text-gray-500 uppercase block mb-2">Price Range: Rs. 0 - Rs. {priceRange[1].toLocaleString()}</label>
                    <input 
                       type="range" 
                       min="0" 
                       max="100000" 
                       step="1000"
                       value={priceRange[1]}
                       onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                       className="w-full accent-neon-pink h-1 bg-gray-200 dark:bg-white/20 rounded-lg appearance-none cursor-pointer"
                    />
                 </div>
              </div>
           </div>
        )}
      </div>

      <div className="px-4 pt-4 space-y-8">
        {filteredProducts.length === 0 ? (
           <div className="text-center py-20">
              <div className="w-16 h-16 bg-gray-100 dark:bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                 <Search size={32} className="text-gray-400" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">No items found</h3>
              <p className="text-gray-500 text-sm">Try adjusting your filters or search query.</p>
              <button onClick={() => { setSearchQuery(''); setSelectedCategory('All'); setPriceRange([0, 100000]); }} className="mt-4 text-neon-pink font-bold text-sm hover:underline">
                 Reset Filters
              </button>
           </div>
        ) : feedContent.type === 'GRID' ? (
           // GRID VIEW (Search/Filter Results)
           <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {(feedContent.items as Product[]).map(product => (
                 <ProductCard 
                    key={product.id}
                    product={product}
                    onClick={() => handleProductSelect(product)}
                    isWishlisted={false}
                    onToggleWishlist={(e) => e.stopPropagation()}
                 />
              ))}
           </div>
        ) : (
           // FEED VIEW (Vendor Rows)
           (feedContent.items as { vendor: Vendor, items: Product[] }[]).map(({ vendor, items }) => (
            <div key={vendor.id} className="relative">
              {/* Vendor Header */}
              <div className="flex items-center justify-between mb-3 px-1">
                <div 
                  onClick={() => navigate(`/shop/${vendor.id}`)}
                  className="flex items-center gap-3 cursor-pointer group"
                >
                  <div className={`p-[2px] rounded-full bg-gradient-to-tr ${vendor.themeColor}`}>
                     <img src={vendor.avatar} className="w-10 h-10 rounded-full border-2 border-white dark:border-black object-cover" />
                  </div>
                  <div>
                     <h3 className="font-bold text-gray-900 dark:text-white text-sm group-hover:text-neon-blue transition-colors flex items-center gap-1">
                       {vendor.name}
                       {vendor.verified && <span className="text-neon-blue text-[10px]">✓</span>}
                     </h3>
                     <div className="flex items-center gap-2 text-[10px] text-gray-500 dark:text-gray-400">
                        <span className="flex items-center gap-0.5 font-bold text-yellow-600 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-500/10 px-1.5 py-0.5 rounded border border-yellow-200 dark:border-yellow-500/20">
                           <Star size={10} fill="currentColor"/> {vendor.rating}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-0.5"><MapPin size={10}/> Kathmandu</span>
                     </div>
                  </div>
                </div>
                
                <button 
                  onClick={() => navigate(`/shop/${vendor.id}`)}
                  className="text-xs font-bold text-gray-500 hover:text-gray-900 dark:hover:text-white flex items-center gap-1"
                >
                   Visit <ChevronRight size={14}/>
                </button>
              </div>

              {/* Sliding Products */}
              <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-4 -mx-4 px-4 scroll-smooth">
                {items.map((product) => (
                  <div className="min-w-[140px] w-[140px] flex-none" key={product.id}>
                     <ProductCard 
                        product={product} 
                        onClick={() => handleProductSelect(product)}
                        isWishlisted={false} 
                        onToggleWishlist={(e) => e.stopPropagation()} 
                     />
                  </div>
                ))}
                
                {/* "See All" Card */}
                <div 
                   onClick={() => navigate(`/shop/${vendor.id}`)}
                   className="min-w-[100px] flex flex-col items-center justify-center rounded-3xl border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 cursor-pointer hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
                >
                   <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-white/10 flex items-center justify-center mb-2 text-gray-600 dark:text-white">
                      <ChevronRight size={16} />
                   </div>
                   <span className="text-[10px] font-bold text-gray-500 dark:text-gray-400">View All</span>
                </div>
              </div>
              
              {/* Divider */}
              <div className="h-[1px] bg-gradient-to-r from-transparent via-gray-200 dark:via-white/10 to-transparent mt-2" />
            </div>
           ))
        )}

        {/* Load More Button */}
        {hasMore && (
           <div className="flex justify-center pt-8">
              <button 
                 onClick={handleLoadMore}
                 className="px-8 py-3 bg-white dark:bg-white/5 text-gray-900 dark:text-white font-bold rounded-full border border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors flex items-center gap-2"
              >
                 Load More <ChevronRight size={16} />
              </button>
           </div>
        )}
      </div>

      {/* --- PRODUCT SHEET MODAL --- */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[150] overflow-y-auto bg-black/90 backdrop-blur-md animate-in fade-in duration-300">
            <div className="animate-in slide-in-from-bottom duration-300 min-h-full">
                <ProductDetail 
                    product={selectedProduct}
                    onBack={() => setSelectedProduct(null)}
                    addToCart={addToCart}
                    toggleWishlist={toggleWishlist}
                    wishlist={wishlist}
                    addToast={addToast}
                    onCreateOrder={onCreateOrder}
                    onBid={onBid}
                    userMT={userMT}
                />
            </div>
        </div>
      )}
    </div>
  );
};

export default ThriftFeed;
