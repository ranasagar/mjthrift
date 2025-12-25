
import React, { useState } from 'react';
import { X, MessageCircle, Sparkles, Coins } from 'lucide-react';
import { Product } from '../types';

interface PaymentModalProps {
  product: Product;
  onClose: () => void;
  onConfirmOrder?: () => void;
  discount?: number; // From gamification/haggle
  userBalance: number; // Real user MT balance
}

const PaymentModal: React.FC<PaymentModalProps> = ({ product, onClose, onConfirmOrder, discount = 0, userBalance }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [useTokens, setUseTokens] = useState(false);
  
  // Calculations
  const discountedPrice = Math.floor(product.price * (1 - discount/100));
  const maxTokenDiscount = Math.floor(discountedPrice * 0.2); // Max 20%
  const tokenDiscount = useTokens ? Math.min(userBalance, maxTokenDiscount) : 0;
  const finalPrice = discountedPrice - tokenDiscount;

  const handleConfirm = () => {
    setIsProcessing(true);

    // 1. Trigger Order Creation in App State
    if (onConfirmOrder) {
      onConfirmOrder();
    }

    // 2. Open WhatsApp after short delay
    setTimeout(() => {
      const message = `
🛍️ *NEW ORDER REQUEST - MILIJULI*
---------------------------
📦 *Product:* ${product.title}
💰 *Listing Price:* Rs. ${product.price.toLocaleString()}
🏷️ *Discount:* ${discount}%
🪙 *MT Redeemed:* ${tokenDiscount}
💵 *Final Price:* Rs. ${finalPrice.toLocaleString()}
🆔 *SKU:* ${product.id}
---------------------------
Hi ${product.vendor.name}, I want to confirm this order! Please send payment details.
      `.trim();

      const url = `https://wa.me/?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank');
      
      setIsProcessing(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="w-full max-w-sm bg-white dark:bg-[#090909] border-t sm:border border-gray-200 dark:border-white/10 rounded-t-[2.5rem] sm:rounded-3xl p-6 relative overflow-hidden shadow-[0_-10px_40px_rgba(0,0,0,0.1)] dark:shadow-[0_-10px_40px_rgba(57,255,20,0.1)] animate-in slide-in-from-bottom duration-500 transition-colors">
        
        {/* Decorative Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-gray-300 dark:via-white/20 to-transparent rounded-full mt-3 sm:hidden" />
        <div className="absolute top-0 right-0 w-40 h-40 bg-neon-green/10 blur-[60px] rounded-full pointer-events-none" />

        <div className="flex justify-between items-center mb-6 mt-2">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Confirm Order ⚡</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">Directly with Vendor</p>
          </div>
          <button onClick={onClose} className="p-2 bg-gray-100 dark:bg-white/5 rounded-full hover:bg-gray-200 dark:hover:bg-white/10 transition-colors">
            <X size={20} className="text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        {/* Product Summary */}
        <div className="flex gap-4 p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/5 mb-6">
          <img src={product.image} className="w-16 h-16 rounded-xl object-cover bg-gray-200" alt="Product" />
          <div className="flex-1">
            <p className="text-sm font-bold text-gray-900 dark:text-white line-clamp-1">{product.title}</p>
            <div className="flex justify-between items-end mt-1">
                <div>
                    {discount > 0 && <span className="text-xs text-gray-500 line-through mr-2">Rs. {product.price.toLocaleString()}</span>}
                    <p className="text-neon-pink font-bold">Rs. {finalPrice.toLocaleString()}</p>
                </div>
                {discount > 0 && (
                    <span className="text-[10px] bg-neon-pink/10 dark:bg-neon-pink/20 text-neon-pink px-2 py-0.5 rounded-full font-bold flex items-center gap-1 border border-neon-pink/20">
                       <Sparkles size={10}/> {discount}% OFF
                    </span>
                )}
            </div>
            <p className="text-[10px] text-gray-500 mt-1">Vendor: {product.vendor.name}</p>
          </div>
        </div>

        {/* Token Redemption */}
        <div className="bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl p-3 mb-6 flex items-center justify-between">
           <div className="flex items-center gap-2">
              <Coins className="text-yellow-500 dark:text-yellow-400" size={18} />
              <div>
                 <p className="text-xs font-bold text-gray-900 dark:text-white">Use Milijuli Tokens (MT)</p>
                 <p className="text-[10px] text-gray-500 dark:text-gray-400">Balance: {userBalance} MT (Max -Rs. {maxTokenDiscount})</p>
              </div>
           </div>
           <button 
             onClick={() => setUseTokens(!useTokens)}
             className={`w-10 h-6 rounded-full p-1 transition-colors ${useTokens ? 'bg-neon-green' : 'bg-gray-300 dark:bg-gray-700'}`}
           >
              <div className={`w-4 h-4 bg-white rounded-full shadow transition-transform ${useTokens ? 'translate-x-4' : ''}`} />
           </button>
        </div>

        <div className="bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-500/20 p-4 rounded-xl mb-6">
           <h3 className="text-green-600 dark:text-green-500 font-bold text-sm mb-1 flex items-center gap-2">
             <MessageCircle size={16}/> Payment via WhatsApp
           </h3>
           <p className="text-xs text-gray-600 dark:text-gray-400">
             To ensure safety, you will chat directly with the vendor to arrange payment (eSewa, Khalti, or Cash) and shipping.
           </p>
        </div>

        {/* Action Button */}
        <button
          disabled={isProcessing}
          onClick={handleConfirm}
          className="w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300 bg-neon-green text-black hover:scale-[1.02] shadow-[0_0_20px_rgba(57,255,20,0.3)]"
        >
          {isProcessing ? (
            <>
              <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
              Opening Chat...
            </>
          ) : (
            'Confirm & Chat 💬'
          )}
        </button>

        <p className="text-[10px] text-center text-gray-500 mt-4">
          By continuing, you agree to negotiate responsibly.
        </p>

      </div>
    </div>
  );
};

export default PaymentModal;
