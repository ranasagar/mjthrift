
import React, { useState, useEffect } from 'react';
import { Heart, Clock, Gavel, Plus, Zap, Timer } from 'lucide-react';
import { Product, ProductType } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: () => void;
  isWishlisted: boolean;
  onToggleWishlist: (e: React.MouseEvent) => void;
  onAddToCart?: (e: React.MouseEvent) => void;
  theme?: any; // New optional prop for theme override
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick, isWishlisted, onToggleWishlist, onAddToCart, theme }) => {
  const isAuction = product.type === ProductType.AUCTION;
  const [timeLeft, setTimeLeft] = useState('');
  
  // Use first image if array exists, else fallback
  const displayImage = product.images && product.images.length > 0 ? product.images[0] : product.image;

  // Determine if it is promoted
  const isPromoted = product.promotedUntil && new Date(product.promotedUntil).getTime() > Date.now();

  // Determine if it is a Drop (Scheduled for future)
  const isDrop = product.releaseDate && new Date(product.releaseDate).getTime() > Date.now();

  useEffect(() => {
    // Only run timer for Auctions or Drops
    if (!product.endsAt && !product.releaseDate) return;

    const targetDate = isDrop ? new Date(product.releaseDate!) : new Date(product.endsAt!);

    const updateTimer = () => {
      const diff = targetDate.getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft(isDrop ? 'LIVE NOW' : 'Ended');
        return;
      }
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      setTimeLeft(isDrop ? `Drops in ${hours}h ${mins}m` : `${hours}h ${mins}m`);
    };

    updateTimer();
    const interval = setInterval(updateTimer, 60000);
    return () => clearInterval(interval);
  }, [product.endsAt, product.releaseDate, isDrop]);


  // Dynamic Styles based on theme
  const cardBg = theme ? theme.cardBg : 'bg-white dark:bg-[#111]';
  const cardBorder = isPromoted 
    ? 'border-yellow-400 dark:border-yellow-500/50 shadow-[0_0_15px_rgba(234,179,8,0.2)]' 
    : theme ? theme.cardBorder : 'border-gray-200 dark:border-white/10';
  
  const accentText = theme ? theme.accent : 'text-neon-pink';

  return (
    <div 
      onClick={onClick}
      className={`group relative rounded-3xl overflow-hidden ${cardBg} border ${cardBorder} cursor-pointer transition-all duration-300 hover:shadow-xl hover:shadow-neon-purple/20 hover:-translate-y-1`}
    >
      {/* Promoted Badge */}
      {isPromoted && (
         <div className="absolute top-0 right-0 bg-yellow-400 text-black text-[9px] font-bold px-2 py-1 rounded-bl-xl z-30 flex items-center gap-1 shadow-sm">
            <Zap size={10} fill="currentColor"/> SPONSORED
         </div>
      )}

      {/* Glow on Hover */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-neon-pink/50 rounded-3xl transition-colors duration-500 pointer-events-none z-20" />

      {/* Image Container */}
      <div className="aspect-[4/5] overflow-hidden relative bg-gray-100 dark:bg-gray-900">
        <img 
          src={displayImage} 
          alt={product.title} 
          loading="lazy"
          decoding="async"
          className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${isDrop ? 'grayscale hover:grayscale-0' : ''}`}
        />
        
        {/* Improved Gradient Overlay for Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1 items-start z-10">
          {isAuction ? (
            <div className={`px-2.5 py-1.5 bg-black/80 backdrop-blur-md text-white border border-white/20 text-[10px] font-bold rounded-lg flex items-center gap-1.5 animate-pulse shadow-lg`}>
              <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
              <Clock size={10} className="text-white" /> 
              {timeLeft}
            </div>
          ) : isDrop ? (
            <div className={`px-2.5 py-1.5 bg-black/90 backdrop-blur-md text-white border border-neon-blue/50 text-[10px] font-bold rounded-lg flex items-center gap-1.5 shadow-lg`}>
              <Timer size={10} className="text-neon-blue" /> 
              {timeLeft}
            </div>
          ) : (
             product.condition && (
              <div className="px-2.5 py-1.5 bg-white/10 backdrop-blur-md border border-white/10 text-white text-[10px] font-bold rounded-lg shadow-sm">
                {product.condition}
              </div>
            )
          )}
        </div>

        {/* Wishlist Button - Floating */}
        <button 
          onClick={onToggleWishlist}
          className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md border transition-all duration-300 z-20 ${
            isWishlisted 
              ? 'bg-neon-pink text-black border-neon-pink scale-110 shadow-lg shadow-neon-pink/30' 
              : 'bg-black/40 text-white border-white/20 hover:bg-white/20'
          }`}
        >
          <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} className={isWishlisted ? "animate-bounce-fast" : ""} />
        </button>
      </div>

      {/* Info Section - Now part of the image container technically, but styled to look seamless */}
      <div className="absolute bottom-0 left-0 right-0 p-4 pt-12 z-10">
        
        {/* Vendor Avatar overlapping */}
        <div className="absolute -top-3 right-4 w-9 h-9 rounded-full border-2 border-white dark:border-[#222] overflow-hidden bg-black shadow-lg z-10">
            <img src={product.vendor.avatar} className="w-full h-full object-cover" loading="lazy" />
        </div>

        <h3 className={`text-sm font-bold text-white leading-tight line-clamp-1 mb-1 pr-10 drop-shadow-md`}>
          {product.title}
        </h3>
        
        <div className="flex items-end justify-between mt-1">
          <div>
            {product.originalPrice && (
              <p className="text-[10px] text-gray-400 line-through mb-0.5">Rs. {product.originalPrice.toLocaleString()}</p>
            )}
            <p className={`text-lg font-black ${isDrop ? 'text-gray-400' : accentText} neon-text tracking-wide drop-shadow-sm`}>
              {isDrop ? 'COMING SOON' : `Rs. ${(isAuction ? product.currentBid : product.price)?.toLocaleString()}`}
            </p>
          </div>
          
          {isAuction && (
             <div className="flex items-center gap-1 text-[10px] text-gray-300 bg-white/10 px-2 py-1 rounded-md border border-white/10 backdrop-blur-md">
               <Gavel size={10} /> {product.bids} bids
             </div>
          )}
          
          {!isAuction && !isDrop && onAddToCart && (
             <button 
               onClick={onAddToCart}
               className={`p-2 rounded-full backdrop-blur-md bg-white/10 text-white border border-white/10 hover:bg-white/20 active:scale-95 transition-all shadow-lg`}
             >
               <Plus size={16} />
             </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
