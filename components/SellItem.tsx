
import React, { useState } from 'react';
import { Upload, X, ArrowLeft, Check, DollarSign, Gavel, Tag, Sparkles, Store, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../constants';
import { generateProductImage } from '../services/geminiService';
import { Product, ProductType, Vendor } from '../types';

interface SellItemProps {
  isVendor: boolean;
  onAddProduct?: (product: Product) => void;
  vendor?: Vendor;
}

const SellItem: React.FC<SellItemProps> = ({ isVendor, onAddProduct, vendor }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [showAiInput, setShowAiInput] = useState(false);
  
  // Form State
  const [images, setImages] = useState<string[]>([]);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [condition, setCondition] = useState('Used - Good');
  const [isAuction, setIsAuction] = useState(false);

  const handleBack = () => {
    if (window.history.state && window.history.state.idx > 0) {
        navigate(-1);
    } else {
        navigate('/');
    }
  };

  // Vendor Restriction Check
  if (!isVendor || !vendor) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-[#050505] flex flex-col items-center justify-center p-6 text-center transition-colors duration-300">
        <div className="w-24 h-24 bg-gray-200 dark:bg-white/5 rounded-full flex items-center justify-center mb-6 relative">
          <Store size={40} className="text-gray-500" />
          <div className="absolute -bottom-1 -right-1 bg-red-500 rounded-full p-2 border-4 border-white dark:border-black">
            <Lock size={16} className="text-white" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Vendor Access Only</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-xs">
          Only verified vendors can create products and auctions on Milijuli.
        </p>
        <button 
          onClick={() => navigate('/become-vendor')} 
          className="w-full max-w-xs py-4 bg-neon-pink text-black font-bold rounded-xl hover:scale-105 transition-transform"
        >
          Become a Vendor
        </button>
        <button 
          onClick={handleBack}
          className="mt-4 text-sm text-gray-500 hover:text-gray-900 dark:hover:text-white"
        >
          Back to Home
        </button>
      </div>
    );
  }

  // Mock Image Upload
  const handleImageUpload = () => {
    // In a real app, this would open file picker
    const newImage = 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=600';
    if (images.length < 4) {
      setImages([...images, newImage]);
    }
  };

  // AI Image Generation
  const handleAiGenerate = async () => {
    if (!aiPrompt.trim()) return;
    
    setIsGenerating(true);
    const generatedImage = await generateProductImage(aiPrompt);
    setIsGenerating(false);
    
    if (generatedImage) {
      if (images.length < 4) {
        setImages([...images, generatedImage]);
        setShowAiInput(false);
        setAiPrompt('');
      }
    } else {
      alert("Failed to generate image. Please check API Key.");
    }
  };

  const handlePublish = () => {
    if (!onAddProduct) return;
    setLoading(true);
    
    setTimeout(() => {
      const newProduct: Product = {
         id: `p-${Date.now()}`,
         title: title,
         price: parseInt(price),
         images: images,
         image: images[0],
         vendor: vendor,
         type: isAuction ? ProductType.AUCTION : ProductType.THRIFT,
         likes: 0,
         condition: condition,
         reviews: [],
         description: `${condition}. ${category}. Listing created on ${new Date().toLocaleDateString()}.`,
         currentBid: isAuction ? parseInt(price) : undefined,
         bids: isAuction ? 0 : undefined,
         endsAt: isAuction ? new Date(Date.now() + 86400000) : undefined // 24 hours for demo
      };

      onAddProduct(newProduct);
      setLoading(false);
      navigate('/'); 
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#050505] text-gray-900 dark:text-white pb-24 transition-colors duration-300">
      {/* Header */}
      <div className="p-4 flex items-center justify-between border-b border-gray-200 dark:border-white/5 bg-white/80 dark:bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <button onClick={handleBack} className="p-3 bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 rounded-full active:scale-95 transition-transform text-gray-900 dark:text-white">
          <ArrowLeft size={20} />
        </button>
        <h1 className="font-bold">List Item</h1>
        <div className="w-10" /> {/* Spacer */}
      </div>

      <div className="p-4 max-w-lg mx-auto">
        
        {/* Progress Bar */}
        <div className="flex gap-2 mb-8">
           {[1, 2, 3].map(i => (
             <div key={i} className={`h-1 flex-1 rounded-full transition-colors ${i <= step ? 'bg-neon-pink' : 'bg-gray-200 dark:bg-white/10'}`} />
           ))}
        </div>

        {/* STEP 1: PHOTOS */}
        {step === 1 && (
          <div className="animate-in slide-in-from-right duration-300">
            <h2 className="text-2xl font-bold mb-2">Photos & Vibes 📸</h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">Add up to 4 photos. Use AI to generate professional shots.</p>

            <div className="grid grid-cols-2 gap-4 mb-6">
               {images.map((img, idx) => (
                 <div key={idx} className="aspect-square rounded-2xl overflow-hidden relative group border border-gray-200 dark:border-white/10">
                   <img src={img} className="w-full h-full object-cover" />
                   <button 
                     onClick={() => setImages(images.filter((_, i) => i !== idx))}
                     className="absolute top-2 right-2 p-1 bg-black/50 rounded-full text-white hover:bg-red-500 transition-colors"
                   >
                     <X size={14} />
                   </button>
                   <div className="absolute bottom-2 left-2 bg-black/60 px-2 rounded text-[10px] font-bold text-white">Img {idx + 1}</div>
                 </div>
               ))}
               
               {images.length < 4 && (
                 <>
                   <button 
                     onClick={handleImageUpload}
                     className="aspect-square rounded-2xl border-2 border-dashed border-gray-300 dark:border-white/20 flex flex-col items-center justify-center gap-2 hover:border-gray-400 dark:hover:border-white/50 hover:bg-gray-100 dark:hover:bg-white/5 transition-colors group"
                   >
                      <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-white/5 flex items-center justify-center group-hover:bg-gray-300 dark:group-hover:bg-white/10 transition-colors">
                        <Upload size={20} className="text-gray-500 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white" />
                      </div>
                      <span className="text-xs font-bold text-gray-500 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white">Upload</span>
                   </button>

                   <button 
                     onClick={() => setShowAiInput(true)}
                     className="aspect-square rounded-2xl border-2 border-dashed border-neon-pink/30 flex flex-col items-center justify-center gap-2 hover:border-neon-pink hover:bg-neon-pink/5 transition-colors group"
                   >
                      <div className="w-10 h-10 rounded-full bg-neon-pink/10 flex items-center justify-center group-hover:bg-neon-pink/20 transition-colors">
                        <Sparkles size={20} className="text-neon-pink" />
                      </div>
                      <span className="text-xs font-bold text-neon-pink">AI Gen</span>
                   </button>
                 </>
               )}
            </div>

            {/* AI Generator Input */}
            {showAiInput && (
              <div className="mb-6 p-4 bg-white dark:bg-white/5 rounded-2xl border border-neon-pink/30 animate-in slide-in-from-top-2 shadow-lg">
                 <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold text-neon-pink uppercase flex items-center gap-1">
                      <Sparkles size={12}/> Describe Item
                    </label>
                    <button onClick={() => setShowAiInput(false)}><X size={14} className="text-gray-500 hover:text-gray-900 dark:hover:text-white"/></button>
                 </div>
                 <div className="flex gap-2">
                    <input 
                      value={aiPrompt}
                      onChange={(e) => setAiPrompt(e.target.value)}
                      placeholder="e.g. A vintage red leather jacket..."
                      className="flex-1 bg-gray-100 dark:bg-black border border-gray-300 dark:border-white/10 rounded-xl px-3 py-2 text-sm text-gray-900 dark:text-white focus:border-neon-pink outline-none"
                      onKeyPress={(e) => e.key === 'Enter' && handleAiGenerate()}
                    />
                    <button 
                      onClick={handleAiGenerate}
                      disabled={isGenerating || !aiPrompt}
                      className="px-4 bg-neon-pink text-black rounded-xl font-bold text-sm disabled:opacity-50"
                    >
                      {isGenerating ? <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin"/> : 'Go'}
                    </button>
                 </div>
              </div>
            )}

            <button 
              onClick={() => setStep(2)} 
              disabled={images.length === 0}
              className="w-full py-4 bg-black dark:bg-white text-white dark:text-black font-bold rounded-xl disabled:opacity-50"
            >
              Next Step
            </button>
          </div>
        )}

        {/* STEP 2: DETAILS */}
        {step === 2 && (
          <div className="animate-in slide-in-from-right duration-300 space-y-6">
            <div>
               <h2 className="text-2xl font-bold mb-2">The Details 📝</h2>
               <p className="text-gray-500 dark:text-gray-400 text-sm">Tell them what you got.</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Title</label>
                <input 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Vintage Nike Sweatshirt"
                  className="w-full bg-transparent border-b border-gray-300 dark:border-white/20 py-3 text-lg focus:border-neon-pink outline-none placeholder:text-gray-400 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Category</label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {CATEGORIES.map(cat => (
                    <button 
                      key={cat}
                      onClick={() => setCategory(cat)}
                      className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                        category === cat 
                          ? 'bg-neon-pink text-black border-neon-pink' 
                          : 'bg-white dark:bg-white/5 border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10 text-gray-700 dark:text-white'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Condition</label>
                <select 
                  value={condition}
                  onChange={(e) => setCondition(e.target.value)}
                  className="w-full bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 mt-2 outline-none focus:border-neon-pink appearance-none text-gray-900 dark:text-white"
                >
                  <option className="text-black">New with tags</option>
                  <option className="text-black">Like New</option>
                  <option className="text-black">Used - Good</option>
                  <option className="text-black">Used - Fair</option>
                </select>
              </div>
            </div>

            <div className="flex gap-4">
               <button onClick={() => setStep(1)} className="flex-1 py-4 bg-gray-200 dark:bg-white/5 text-gray-900 dark:text-white font-bold rounded-xl">Back</button>
               <button 
                 onClick={() => setStep(3)} 
                 disabled={!title || !category}
                 className="flex-1 py-4 bg-black dark:bg-white text-white dark:text-black font-bold rounded-xl disabled:opacity-50"
               >
                 Next
               </button>
            </div>
          </div>
        )}

        {/* STEP 3: PRICING & MODE */}
        {step === 3 && (
          <div className="animate-in slide-in-from-right duration-300 space-y-6">
            <div>
               <h2 className="text-2xl font-bold mb-2">Pricing & Mode 💰</h2>
               <p className="text-gray-500 dark:text-gray-400 text-sm">How do you want to sell?</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
               <button 
                 onClick={() => setIsAuction(false)}
                 className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                   !isAuction ? 'bg-neon-pink/10 border-neon-pink text-gray-900 dark:text-white' : 'bg-white dark:bg-white/5 border-gray-200 dark:border-white/10 text-gray-500 hover:bg-gray-50 dark:hover:bg-white/10'
                 }`}
               >
                 <Tag size={24} className={!isAuction ? 'text-neon-pink' : ''} />
                 <span className="font-bold">Fixed Price</span>
                 <span className="text-[10px]">Allow Haggling</span>
               </button>
               <button 
                 onClick={() => setIsAuction(true)}
                 className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                   isAuction ? 'bg-neon-pink/10 border-neon-pink text-gray-900 dark:text-white' : 'bg-white dark:bg-white/5 border-gray-200 dark:border-white/10 text-gray-500 hover:bg-gray-50 dark:hover:bg-white/10'
                 }`}
               >
                 <Gavel size={24} className={isAuction ? 'text-neon-pink' : ''} />
                 <span className="font-bold">Auction</span>
                 <span className="text-[10px]">Real-time Bids</span>
               </button>
            </div>

            <div className="bg-white dark:bg-white/5 p-6 rounded-2xl border border-gray-200 dark:border-white/10 text-center">
               <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">
                 {isAuction ? 'Starting Bid' : 'Listing Price'}
               </label>
               <div className="flex items-center justify-center gap-2 text-4xl font-bold text-gray-900 dark:text-white">
                 <span className="text-gray-500">Rs.</span>
                 <input 
                   type="number" 
                   value={price}
                   onChange={(e) => setPrice(e.target.value)}
                   placeholder="0"
                   className="bg-transparent w-32 outline-none text-center placeholder:text-gray-300 dark:placeholder:text-gray-700"
                   autoFocus
                 />
               </div>
               {!isAuction && price && (
                 <p className="text-xs text-neon-green mt-2">
                   Min Acceptable: Rs. {Math.floor(parseInt(price) * 0.8)} (Hidden)
                 </p>
               )}
            </div>

            <div className="flex gap-4">
               <button onClick={() => setStep(2)} className="flex-1 py-4 bg-gray-200 dark:bg-white/5 text-gray-900 dark:text-white font-bold rounded-xl">Back</button>
               <button 
                 onClick={handlePublish} 
                 disabled={!price}
                 className="flex-[2] py-4 bg-gradient-to-r from-neon-pink to-purple-600 text-white font-bold rounded-xl shadow-lg shadow-purple-500/30 flex items-center justify-center gap-2 disabled:opacity-50 hover:scale-[1.02] active:scale-95 transition-all"
               >
                 {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><Check size={18} /> Publish Listing</>}
               </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SellItem;
