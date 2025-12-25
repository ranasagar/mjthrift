
import React, { useState } from 'react';
import { ArrowLeft, CheckCircle, Gamepad2, ShoppingBag, Eye, EyeOff, Star, Send, RotateCw, ChevronLeft, ChevronRight, X, ShieldCheck, Heart, Clock, Gavel, TrendingUp, ChevronDown, ChevronUp } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { Product, ProductType, Review } from '../types';
import { INITIAL_PRODUCTS } from '../constants';
import PaymentModal from './PaymentModal';

interface ProductDetailProps {
  product: Product | null;
  addToCart: (p: Product, discount?: number) => void;
  toggleWishlist: (id: string) => void;
  wishlist: string[];
  addToast: (msg: string, type: any) => void;
  onCreateOrder: (p: Product) => void;
  onBid: (p: Product, amount: number) => void;
  userMT: number; 
  onBack?: () => void; // New optional prop for custom back behavior (e.g. closing modal)
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, addToCart, toggleWishlist, wishlist, addToast, onCreateOrder, onBid, userMT, onBack }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [showPayment, setShowPayment] = useState(false);
  const [showBidModal, setShowBidModal] = useState(false);
  const [bidAmount, setBidAmount] = useState<string>('');
  const [isFlipped, setIsFlipped] = useState(false);
  const [currentImageIdx, setCurrentImageIdx] = useState(0);
  const [isUIHidden, setIsUIHidden] = useState(false);
  
  // Hydrate
  const activeProduct = product || INITIAL_PRODUCTS.find(p => p.id === id);

  if (!activeProduct) return <div className="p-10 text-center text-gray-900 dark:text-white flex flex-col items-center justify-center h-screen"><div className="w-8 h-8 border-2 border-neon-pink border-t-transparent rounded-full animate-spin mb-4"/>Loading Item...</div>;

  const isAuction = activeProduct.type === ProductType.AUCTION;
  const images = activeProduct.images && activeProduct.images.length > 0 ? activeProduct.images : [activeProduct.image];
  const isWishlisted = wishlist.includes(activeProduct.id);

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIdx(prev => (prev + 1) % images.length);
  };

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIdx(prev => (prev - 1 + images.length) % images.length);
  };

  const toggleUI = () => {
    setIsUIHidden(!isUIHidden);
  };

  const handleAddToCart = () => {
    addToCart(activeProduct);
  };

  const handlePlaceBid = () => {
      const bid = parseInt(bidAmount);
      if (!bid || bid <= (activeProduct.currentBid || 0)) {
          addToast("Bid must be higher than current price!", "ERROR");
          return;
      }
      onBid(activeProduct, bid);
      setShowBidModal(false);
      setBidAmount('');
  };

  // Robust Back Navigation
  const handleBack = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Check if custom back handler exists (for modal usage)
    if (onBack) {
        onBack();
        return;
    }

    // Default Router Navigation
    if (window.history.state && window.history.state.idx > 0) {
        navigate(-1);
    } else {
        // Fallback to home if direct entry
        navigate('/');
    }
  };

  // --- SUB-COMPONENT: Product Info Section (Shared between mobile/desktop) ---
  const ProductInfoSection = () => (
    <>
       {/* Sticker Price */}
       <div className="absolute -top-8 -right-4 md:top-6 md:right-6 bg-neon-pink text-black px-5 py-2.5 rounded-lg font-bold text-xl shadow-[0_10px_20px_rgba(255,0,255,0.4)] rotate-12 border-4 border-white/20 z-10 transform hover:scale-110 hover:rotate-0 transition-all duration-300">
          Rs. {(isAuction ? activeProduct.currentBid : activeProduct.price)?.toLocaleString()}
       </div>

       <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 leading-tight mt-8 md:mt-2 max-w-[80%]">{activeProduct.title}</h1>
       
       {/* COLOR-CODED TAGS */}
       <div className="flex flex-wrap gap-2 mb-6">
         {/* Type */}
         <span className="flex items-center gap-1 px-3 py-1.5 bg-purple-100 dark:bg-purple-900/30 border border-purple-200 dark:border-purple-500/30 rounded-lg text-xs text-purple-600 dark:text-purple-300 font-bold uppercase tracking-wide">
            {isAuction ? <Gavel size={12}/> : <ShoppingBag size={12}/>}
            {activeProduct.type}
         </span>
         
         {/* Condition */}
         {activeProduct.condition && (
           <span className="flex items-center gap-1 px-3 py-1.5 bg-emerald-100 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-500/30 rounded-lg text-xs text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-wide">
              <ShieldCheck size={12}/>
              {activeProduct.condition}
           </span>
         )}
         
         {/* Size */}
         {activeProduct.size && (
           <span className="px-3 py-1.5 bg-blue-100 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-500/30 rounded-lg text-xs text-blue-600 dark:text-blue-400 font-bold uppercase tracking-wide">
              Size: {activeProduct.size}
           </span>
         )}

         {/* Bids Count (If Auction) */}
         {isAuction && (
            <span className="flex items-center gap-1 px-3 py-1.5 bg-orange-100 dark:bg-orange-900/30 border border-orange-200 dark:border-orange-500/30 rounded-lg text-xs text-orange-600 dark:text-orange-400 font-bold uppercase tracking-wide">
               <TrendingUp size={12} /> {activeProduct.bids} Bids
            </span>
         )}
       </div>

       <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 leading-relaxed">
         {activeProduct.description || "No description provided. But looks fire 🔥"}
       </p>

       {/* --- HIGHLIGHTED VENDOR CARD --- */}
       <div 
         onClick={() => navigate(`/shop/${activeProduct.vendor.id}`)}
         className="relative overflow-hidden flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-gradient-to-r dark:from-gray-900 dark:via-gray-900 dark:to-blue-900/20 border border-gray-200 dark:border-neon-blue/30 shadow-sm dark:shadow-[0_0_15px_rgba(0,255,255,0.05)] mb-4 cursor-pointer hover:border-gray-300 dark:hover:border-neon-blue/60 hover:shadow-md dark:hover:shadow-[0_0_20px_rgba(0,255,255,0.1)] transition-all group"
       >
         <div className="absolute top-0 right-0 w-20 h-20 bg-neon-blue/5 dark:bg-neon-blue/10 blur-[30px] rounded-full group-hover:bg-neon-blue/10 dark:group-hover:bg-neon-blue/20 transition-colors" />
         
         <div className="relative">
            <img src={activeProduct.vendor.avatar} className="w-12 h-12 rounded-full border-2 border-gray-100 dark:border-neon-blue/50" alt="Vendor" />
            {activeProduct.vendor.verified && (
                <div className="absolute -bottom-1 -right-1 bg-black rounded-full p-0.5">
                    <CheckCircle size={14} className="text-neon-blue fill-current" />
                </div>
            )}
         </div>
         
         <div className="flex-1 relative z-10">
           <p className="text-xs text-neon-blue font-bold uppercase tracking-wider mb-0.5">Verified Seller</p>
           <p className="text-sm font-bold flex items-center gap-1 text-gray-900 dark:text-white">
             {activeProduct.vendor.name} 
           </p>
           <div className="flex items-center gap-2 mt-1">
              <div className="flex text-yellow-400">
                  <Star size={10} fill="currentColor"/>
                  <Star size={10} fill="currentColor"/>
                  <Star size={10} fill="currentColor"/>
                  <Star size={10} fill="currentColor"/>
                  <Star size={10} fill="currentColor" className="opacity-50"/>
              </div>
              <p className="text-[10px] text-gray-500 dark:text-gray-400">({activeProduct.vendor.followers.toLocaleString()} followers)</p>
           </div>
         </div>
         <ChevronRight size={18} className="text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-neon-blue transition-colors" />
       </div>

       {/* --- HIGHLIGHTED REVIEWS BUTTON --- */}
       <button 
         onClick={() => setIsFlipped(true)}
         className="w-full py-4 mb-6 bg-gray-100 dark:bg-white/10 border border-gray-200 dark:border-white/10 rounded-xl text-sm font-bold text-gray-900 dark:text-white flex items-center justify-center gap-3 hover:bg-gray-200 dark:hover:bg-white/20 hover:scale-[1.02] transition-all shadow-sm group"
       >
         {/* Face Pile Social Proof */}
         <div className="flex -space-x-2">
            <div className="w-6 h-6 rounded-full bg-gray-300 dark:bg-gray-700 border border-white dark:border-black overflow-hidden"><img src="https://i.pravatar.cc/100?img=1" /></div>
            <div className="w-6 h-6 rounded-full bg-gray-300 dark:bg-gray-600 border border-white dark:border-black overflow-hidden"><img src="https://i.pravatar.cc/100?img=5" /></div>
            <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-500 border border-white dark:border-black flex items-center justify-center text-[8px] font-bold text-gray-700 dark:text-white">+3</div>
         </div>
         
         <span className="flex items-center gap-2 group-hover:text-purple-600 dark:group-hover:text-neon-yellow transition-colors">
             <RotateCw size={16} /> Reviews ({activeProduct.reviews.length})
         </span>
       </button>

       {/* Action Buttons */}
       {isAuction ? (
          <div className="space-y-4">
             <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-white/5 p-3 rounded-xl border border-gray-200 dark:border-white/5">
                <div className="flex items-center gap-2">
                   <Clock size={16} className="text-neon-pink"/> 
                   <span className="font-mono text-gray-900 dark:text-white">02h 30m 15s</span>
                </div>
                <span className="text-neon-green font-bold text-xs uppercase tracking-wider">● Live</span>
             </div>
             
             <button 
                onClick={() => setShowBidModal(true)}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-neon-pink to-purple-600 font-bold text-lg text-white shadow-lg shadow-purple-500/25 hover:scale-[1.02] transition-transform animate-pulse-neon"
             >
                Place Bid (Rs. {(activeProduct.currentBid || 0) + 500})
             </button>

             {/* LIVE BIDDING TICKER */}
             <div className="mt-4">
                <h4 className="text-xs font-bold text-gray-500 uppercase mb-3 flex items-center gap-2">
                   <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span> Live Activity
                </h4>
                <div className="space-y-2">
                   {/* Dynamically show recent bid if available, else static mocks */}
                   {activeProduct.bids && activeProduct.bids > 45 ? (
                      <div className="flex items-center justify-between p-2 rounded-lg bg-neon-pink/10 border border-neon-pink/30 animate-in slide-in-from-top">
                         <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-neon-pink to-purple-600 border border-white/10"></div>
                            <span className="text-xs text-gray-900 dark:text-white font-bold">You</span>
                         </div>
                         <div className="text-right">
                            <span className="block text-xs font-bold text-neon-pink">Rs. {activeProduct.currentBid}</span>
                            <span className="block text-[8px] text-gray-500">Just now</span>
                         </div>
                      </div>
                   ) : null}
                   
                   {[
                      { user: 'HypeBeast_NP', amt: (activeProduct.currentBid || 0) - 500, time: '2m ago' },
                      { user: 'ThriftKing', amt: (activeProduct.currentBid || 0) - 1000, time: '5m ago' }
                   ].map((bid, i) => (
                      <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5">
                         <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-gray-300 to-gray-400 dark:from-gray-700 dark:to-gray-600 border border-white/10"></div>
                            <span className="text-xs text-gray-700 dark:text-gray-300 font-medium">{bid.user}</span>
                         </div>
                         <div className="text-right">
                            <span className="block text-xs font-bold text-neon-pink">Rs. {bid.amt}</span>
                            <span className="block text-[8px] text-gray-500">{bid.time}</span>
                         </div>
                      </div>
                   ))}
                </div>
             </div>
          </div>
       ) : (
         <div className="grid grid-cols-5 gap-3">
            <button 
              onClick={() => navigate(`/haggle/${activeProduct.id}`)}
              className="col-span-2 py-4 rounded-2xl bg-gray-100 dark:bg-gray-800 border border-purple-200 dark:border-neon-purple/50 text-purple-600 dark:text-neon-purple font-bold flex flex-col items-center justify-center gap-1 hover:bg-purple-50 dark:hover:bg-neon-purple/10 transition-colors"
            >
              <Gamepad2 size={20} />
              <span className="text-xs">Haggle</span>
            </button>
            <button 
              onClick={handleAddToCart}
              className="col-span-1 py-4 rounded-2xl bg-gray-200 dark:bg-white/10 border border-gray-300 dark:border-white/10 text-gray-700 dark:text-white flex items-center justify-center hover:bg-gray-300 dark:hover:bg-white/20"
            >
               <ShoppingBag size={20} />
            </button>
            <button 
              onClick={() => setShowPayment(true)}
              className="col-span-2 py-4 rounded-2xl bg-neon-green text-black font-bold text-lg flex items-center justify-center gap-2 hover:opacity-90 transition-opacity shadow-[0_0_20px_rgba(57,255,20,0.3)] hover:scale-[1.02] transform"
            >
              Buy Now
            </button>
         </div>
       )}
    </>
  );

  // --- SUB-COMPONENT: Review Section ---
  const ReviewSection = () => (
    <>
       <div className="flex justify-between items-center mb-6 sticky top-0 bg-white dark:bg-[#090909] z-10 py-2 border-b border-gray-200 dark:border-white/10">
         <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2"><Star className="text-yellow-400" fill="currentColor"/> Reviews</h2>
         <button onClick={() => setIsFlipped(false)} className="p-2 bg-gray-100 dark:bg-white/10 rounded-full text-gray-500 dark:text-white hover:bg-gray-200 dark:hover:bg-white/20"><X size={16}/></button>
       </div>

       <div className="space-y-4 mb-6">
         {activeProduct.reviews.length > 0 ? activeProduct.reviews.map(review => (
           <div key={review.id} className="p-4 bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-200 dark:border-white/5">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center font-bold text-xs text-gray-700 dark:text-white uppercase border border-white/10">
                     {review.user[0]}
                  </div>
                  <span className="font-bold text-sm text-gray-900 dark:text-white">{review.user}</span>
                </div>
                <span className="text-[10px] text-gray-500">{review.date}</span>
              </div>
              <div className="flex gap-1 mb-2">
                {[...Array(5)].map((_, i) => (
                   <Star key={i} size={12} className={i < review.rating ? "text-yellow-400" : "text-gray-300 dark:text-gray-700"} fill={i < review.rating ? "currentColor" : "none"}/>
                ))}
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">"{review.comment}"</p>
           </div>
         )) : (
           <div className="text-center text-gray-500 py-8 flex flex-col items-center gap-2">
              <ShieldCheck size={32} className="text-gray-400 dark:text-gray-700" />
              <p>No reviews yet. Be the first!</p>
           </div>
         )}
       </div>

       {/* Write Review */}
       <div className="border-t border-gray-200 dark:border-white/10 pt-4">
         <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-2">Write a Review</h3>
         <div className="flex gap-2 mb-3">
            {[1,2,3,4,5].map(s => <button key={s}><Star size={24} className="text-gray-300 dark:text-gray-700 hover:text-yellow-400 transition-colors"/></button>)}
         </div>
         <div className="flex gap-2">
           <input placeholder="Was it fire? 🔥" className="flex-1 bg-gray-100 dark:bg-black border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-gray-900 dark:text-white outline-none focus:border-neon-pink placeholder:text-gray-500 dark:placeholder:text-gray-600" />
           <button className="p-3 bg-neon-pink rounded-xl text-black hover:scale-105 transition-transform"><Send size={18}/></button>
         </div>
       </div>
    </>
  );

  return (
    <div className="bg-white dark:bg-black min-h-screen relative overflow-hidden flex flex-col md:flex-row transition-colors duration-300">
      
      {/* --- DESKTOP VIEW (MD+) --- */}
      <div className="hidden md:flex w-full min-h-screen">
          {/* Left: Image Carousel (Sticky) */}
          <div className="w-1/2 h-screen sticky top-0 overflow-hidden bg-gray-100 dark:bg-[#050505] flex items-center justify-center relative group">
              <button 
                onClick={handleBack} 
                className="absolute top-6 left-6 z-50 p-3 bg-white/40 dark:bg-black/40 rounded-full text-black dark:text-white hover:bg-white/60 dark:hover:bg-white/10 backdrop-blur-md transition-all active:scale-95 border border-white/20 dark:border-white/10"
              >
                {onBack ? <X size={20}/> : <ArrowLeft size={20}/>}
              </button>
              
              <img src={images[currentImageIdx]} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
              
              {/* Desktop Thumbnails */}
              {images.length > 1 && (
                 <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-30">
                    {images.map((img, idx) => (
                       <button 
                         key={idx}
                         onClick={() => setCurrentImageIdx(idx)}
                         className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${idx === currentImageIdx ? 'border-neon-pink scale-110' : 'border-white/50 dark:border-white/20 opacity-70 hover:opacity-100'}`}
                       >
                         <img src={img} className="w-full h-full object-cover"/>
                       </button>
                    ))}
                 </div>
              )}
          </div>

          {/* Right: Details (Scrollable) */}
          <div className="w-1/2 min-h-screen bg-white dark:bg-[#090909] border-l border-gray-200 dark:border-white/10 p-8 lg:p-12 overflow-y-auto">
             <div className="max-w-xl mx-auto relative">
                <button 
                  onClick={() => toggleWishlist(activeProduct.id)}
                  className={`absolute top-0 right-0 p-3 rounded-full border transition-all ${
                    isWishlisted 
                      ? 'bg-neon-pink text-black border-neon-pink' 
                      : 'bg-gray-100 dark:bg-white/5 text-gray-500 dark:text-white border-gray-200 dark:border-white/10 hover:border-gray-400 dark:hover:border-white/30'
                  }`}
                >
                  <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
                </button>

                {isFlipped ? <ReviewSection /> : <ProductInfoSection />}
             </div>
          </div>
      </div>


      {/* --- MOBILE VIEW (< MD) --- */}
      <div className="md:hidden">
          {/* STICKY FULL SCREEN IMAGE CAROUSEL */}
          <div className={`fixed inset-0 z-0 transition-all duration-500 ease-in-out ${isUIHidden ? 'h-full' : 'h-[60vh]'}`}>
            <img 
              src={images[currentImageIdx]} 
              className="w-full h-full object-cover transition-transform duration-700" 
              alt={activeProduct.title} 
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60 dark:to-black/80 pointer-events-none" />
            
            {/* Navigation & Controls - FIXED Z-INDEX & POSITION */}
            <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-[70] pointer-events-none">
              <button 
                onClick={handleBack} 
                className="pointer-events-auto p-3 bg-white/20 dark:bg-black/40 rounded-full backdrop-blur-md text-white border border-white/20 dark:border-white/10 hover:bg-white/30 dark:hover:bg-white/10 active:scale-95 transition-all shadow-lg cursor-pointer"
              >
                {onBack ? <X size={20}/> : <ArrowLeft size={20}/>}
              </button>
              
              <div className="flex gap-2 pointer-events-auto">
                 <button onClick={toggleUI} className="px-3 py-1.5 bg-white/20 dark:bg-black/40 rounded-full backdrop-blur-md text-xs font-bold border border-white/20 dark:border-white/10 flex items-center gap-1 text-white shadow-lg">
                    {isUIHidden ? <EyeOff size={14}/> : <Eye size={14}/>} {isUIHidden ? 'Show Info' : 'View Full'}
                 </button>
                 <div className="px-3 py-1.5 bg-white/20 dark:bg-black/40 rounded-full backdrop-blur-md text-xs font-bold border border-white/20 dark:border-white/10 text-white shadow-lg">
                   {currentImageIdx + 1}/{images.length}
                 </div>
              </div>
            </div>

            {/* Carousel Arrows */}
            {images.length > 1 && (
              <>
                <button onClick={handlePrevImage} className="absolute left-4 top-1/2 -translate-x-1/2 p-2 bg-black/20 rounded-full text-white backdrop-blur hover:bg-black/50 z-20"><ChevronLeft/></button>
                <button onClick={handleNextImage} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/20 rounded-full text-white backdrop-blur hover:bg-black/50 z-20"><ChevronRight/></button>
              </>
            )}

            {/* Thumbnails */}
            {!isUIHidden && images.length > 1 && (
               <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20 pb-4">
                  {images.map((img, idx) => (
                    <button 
                      key={idx} 
                      onClick={(e) => { e.stopPropagation(); setCurrentImageIdx(idx); }}
                      className={`w-12 h-12 rounded-lg border-2 overflow-hidden transition-all ${idx === currentImageIdx ? 'border-neon-pink scale-110' : 'border-white/30 opacity-70'}`}
                    >
                      <img src={img} className="w-full h-full object-cover" />
                    </button>
                  ))}
               </div>
            )}
          </div>
          
          {/* FLOATING CHEVRON UP (When UI Hidden) */}
          {isUIHidden && (
             <button 
                onClick={toggleUI}
                className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 p-3 bg-black/60 backdrop-blur-md rounded-full border border-white/20 text-white animate-bounce shadow-lg"
             >
                <ChevronUp size={24} />
             </button>
          )}

          {/* DRAGGABLE CONTENT SHEET (Starts at 45vh to show more content) */}
          <div 
            className={`relative z-10 mt-[45vh] transition-transform duration-500 ease-in-out ${isUIHidden ? 'translate-y-[100vh]' : 'translate-y-0'}`}
          >
            {/* 3D FLIP CONTAINER */}
            <div className="perspective-1000 px-3 pb-24">
              <div className={`relative transition-transform duration-700 preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
                
                {/* FRONT SIDE: PRODUCT DETAILS */}
                <div className="bg-white/95 dark:bg-[#090909]/95 backdrop-blur-xl rounded-[2rem] p-6 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] dark:shadow-[0_-10px_40px_rgba(0,0,0,0.8)] border-t border-gray-200 dark:border-white/10 backface-hidden min-h-[55vh]">
                   
                   {/* DRAG HANDLE & CHEVRON */}
                   <div className="flex flex-col items-center justify-center pb-6 -mt-3 cursor-pointer" onClick={toggleUI}>
                     <div className="w-12 h-1.5 bg-gray-300 dark:bg-white/20 rounded-full mb-2" />
                   </div>

                   {/* Like Button (Mobile Floating in Sheet) */}
                   <button 
                    onClick={() => toggleWishlist(activeProduct.id)}
                    className={`absolute -top-6 left-6 p-3 rounded-full shadow-lg border-2 transition-all ${
                      isWishlisted 
                        ? 'bg-neon-pink border-white text-black' 
                        : 'bg-white dark:bg-[#090909] border-gray-100 dark:border-white/20 text-gray-900 dark:text-white'
                    }`}
                   >
                     <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} className={isWishlisted ? "animate-bounce-fast" : ""} />
                   </button>

                   <ProductInfoSection />
                </div>

                {/* BACK SIDE: REVIEWS */}
                <div className="absolute inset-0 bg-white/95 dark:bg-[#090909]/95 backdrop-blur-xl rounded-[2rem] p-6 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] dark:shadow-[0_-10px_40px_rgba(0,0,0,0.8)] border-t border-gray-200 dark:border-white/10 backface-hidden rotate-y-180 h-full overflow-y-auto">
                   <ReviewSection />
                </div>

              </div>
            </div>
          </div>
      </div>

      {showPayment && <PaymentModal product={activeProduct} onClose={() => setShowPayment(false)} onConfirmOrder={() => onCreateOrder(activeProduct)} userBalance={userMT} />}

      {/* BID MODAL */}
      {showBidModal && (
        <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
           <div className="bg-white dark:bg-[#111] w-full max-w-xs rounded-2xl border border-gray-200 dark:border-white/10 p-6 shadow-2xl">
              <div className="flex justify-between items-center mb-4">
                 <h2 className="text-xl font-bold text-gray-900 dark:text-white">Place Bid</h2>
                 <button onClick={() => setShowBidModal(false)}><X className="text-gray-500 dark:text-gray-400" size={20}/></button>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Current High: <span className="text-neon-pink font-bold">Rs. {activeProduct.currentBid}</span></p>
              
              <div className="relative mb-6">
                 <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-bold">Rs.</span>
                 <input 
                    type="number"
                    autoFocus
                    value={bidAmount}
                    onChange={(e) => setBidAmount(e.target.value)}
                    className="w-full bg-gray-100 dark:bg-black border border-gray-300 dark:border-white/20 rounded-xl py-3 pl-10 pr-4 text-gray-900 dark:text-white font-bold outline-none focus:border-neon-pink"
                    placeholder={(activeProduct.currentBid ? activeProduct.currentBid + 100 : 0).toString()}
                 />
              </div>
              
              <button 
                onClick={handlePlaceBid}
                className="w-full py-3 bg-neon-pink text-black font-bold rounded-xl hover:opacity-90"
              >
                 Confirm Bid
              </button>
           </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
