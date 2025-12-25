
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2, Minus, Plus, ShoppingBag, Sparkles, Coins } from 'lucide-react';
import { CartItem, Vendor } from '../types';

interface CartPageProps {
  cart: CartItem[];
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  userMT: number;
  onCheckout: (items: CartItem[], tokensUsed: number) => void;
}

const CartPage: React.FC<CartPageProps> = ({ cart, removeFromCart, updateQuantity, clearCart, userMT, onCheckout }) => {
  const navigate = useNavigate();
  const [useTokens, setUseTokens] = useState(false);
  
  // Calculate totals considering product-level discounts
  const subtotal = cart.reduce((acc: number, item: CartItem) => {
     const price = item.discount ? item.price * (1 - item.discount/100) : item.price;
     return acc + (price * item.quantity);
  }, 0);
  
  const shipping = 150;
  
  // Token Logic: Max 20% of subtotal can be paid with tokens
  const maxTokenDiscount = Math.floor(subtotal * 0.2);
  const tokenDiscount = useTokens ? Math.min(userMT, maxTokenDiscount) : 0;
  
  const total = subtotal + shipping - tokenDiscount;

  const handleBack = () => {
    if (window.history.state && window.history.state.idx > 0) {
        navigate(-1);
    } else {
        navigate('/');
    }
  };

  // Group items by vendor
  const itemsByVendor = cart.reduce((acc, item) => {
    const vId = item.vendor.id;
    if (!acc[vId]) acc[vId] = { vendor: item.vendor, items: [] };
    acc[vId].items.push(item);
    return acc;
  }, {} as Record<string, { vendor: Vendor, items: CartItem[] }>);

  const handleCheckoutAll = () => {
     // 1. Process Order Internally (Deduct Tokens, Save Order Record)
     onCheckout(cart, tokenDiscount);

     // 2. Trigger WhatsApp checkout for each vendor
     Object.values(itemsByVendor).forEach((group: { vendor: Vendor, items: CartItem[] }, index) => {
        setTimeout(() => {
           // Calculate vendor specific total
           const vendorSubtotal = group.items.reduce((s, i) => {
              const p = i.discount ? i.price * (1 - i.discount/100) : i.price;
              return s + (p * i.quantity);
           }, 0);

           // Pro-rate token discount for this vendor based on their share of total value
           const vendorShare = vendorSubtotal / subtotal;
           const vendorTokenDiscount = Math.floor(tokenDiscount * vendorShare);
           const vendorFinalTotal = vendorSubtotal - vendorTokenDiscount;

           const itemList = group.items.map(i => {
              const discountedPrice = i.discount ? Math.floor(i.price * (1 - i.discount/100)) : i.price;
              const discountText = i.discount ? `(${i.discount}% OFF)` : '';
              return `• ${i.quantity}x ${i.title} (Rs. ${discountedPrice}) ${discountText}`;
           }).join('\n');
           
           const message = `
🛍️ *NEW CART ORDER - MILIJULI*
---------------------------
Shop: *${group.vendor.name}*
${itemList}
---------------------------
💰 *Subtotal:* Rs. ${Math.floor(vendorSubtotal).toLocaleString()}
${vendorTokenDiscount > 0 ? `🪙 *MT Redeemed:* -Rs. ${vendorTokenDiscount}` : ''}
💵 *Final Pay:* Rs. ${Math.floor(vendorFinalTotal).toLocaleString()} (+ Shipping)
---------------------------
Hi, I'd like to place this order!
           `.trim();
           
           const url = `https://wa.me/?text=${encodeURIComponent(message)}`;
           window.open(url, '_blank');
        }, index * 1000);
     });
     
     clearCart();
     navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#050505] pb-24 pt-4 px-4 max-w-4xl mx-auto transition-colors duration-300">
       <div className="flex items-center gap-3 mb-6">
          <button onClick={handleBack} className="p-3 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10 text-gray-900 dark:text-white rounded-full active:scale-95 transition-all"><ArrowLeft size={20}/></button>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Shopping Bag ({cart.length})</h1>
       </div>

       {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center">
             <ShoppingBag size={64} className="text-gray-400 mb-4"/>
             <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Your bag is empty</h2>
             <p className="text-gray-500 mb-8">Looks like you haven't found anything yet.</p>
             <button onClick={() => navigate('/')} className="px-8 py-3 bg-neon-pink text-black font-bold rounded-xl">Start Shopping</button>
          </div>
       ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
             <div className="lg:col-span-2 space-y-6">
                {Object.values(itemsByVendor).map((group: any) => (
                  <div key={group.vendor.id} className="bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl overflow-hidden shadow-sm">
                     <div className="p-3 bg-gray-50 dark:bg-white/5 border-b border-gray-200 dark:border-white/5 flex items-center gap-2">
                        <img src={group.vendor.avatar} className="w-6 h-6 rounded-full"/>
                        <span className="font-bold text-sm text-gray-900 dark:text-white">{group.vendor.name}</span>
                     </div>
                     <div className="p-3 space-y-4">
                        {group.items.map((item: CartItem) => (
                           <div key={item.id} className="flex gap-4">
                              <img src={item.image} className="w-20 h-20 rounded-xl object-cover bg-gray-200 dark:bg-gray-800"/>
                              <div className="flex-1 flex flex-col justify-between">
                                 <div>
                                    <div className="flex justify-between items-start">
                                       <h3 className="font-bold text-sm text-gray-900 dark:text-white line-clamp-1">{item.title}</h3>
                                       <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500"><Trash2 size={16}/></button>
                                    </div>
                                    <div className="mt-1">
                                        {item.discount ? (
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs text-gray-500 line-through">Rs. {item.price.toLocaleString()}</span>
                                                <span className="text-xs text-neon-pink font-bold">Rs. {(item.price * (1 - item.discount/100)).toLocaleString()}</span>
                                                <span className="text-[10px] bg-neon-pink/20 text-neon-pink px-1.5 py-0.5 rounded flex items-center gap-1"><Sparkles size={10}/> {item.discount}% OFF</span>
                                            </div>
                                        ) : (
                                            <p className="text-xs text-neon-pink font-bold">Rs. {item.price.toLocaleString()}</p>
                                        )}
                                    </div>
                                 </div>
                                 <div className="flex justify-between items-center mt-2">
                                    <div className="flex items-center gap-3 bg-gray-100 dark:bg-black rounded-lg px-2 py-1 border border-gray-200 dark:border-white/10">
                                       <button onClick={() => updateQuantity(item.id, -1)} className="text-gray-500 hover:text-gray-900 dark:hover:text-white"><Minus size={14}/></button>
                                       <span className="text-xs font-bold w-4 text-center text-gray-900 dark:text-white">{item.quantity}</span>
                                       <button onClick={() => updateQuantity(item.id, 1)} className="text-gray-500 hover:text-gray-900 dark:hover:text-white"><Plus size={14}/></button>
                                    </div>
                                 </div>
                              </div>
                           </div>
                        ))}
                     </div>
                  </div>
                ))}
             </div>

             <div className="lg:col-span-1">
                 <div className="bg-white dark:bg-white/5 rounded-2xl p-6 border border-gray-200 dark:border-white/10 space-y-3 sticky top-24 shadow-sm">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Summary</h3>
                    <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400">
                       <span>Subtotal</span>
                       <span>Rs. {Math.floor(subtotal).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400">
                       <span>Shipping (Estimated)</span>
                       <span>Rs. {shipping}</span>
                    </div>
                    
                    {/* Token Redemption Toggle */}
                    <div className="bg-gray-100 dark:bg-black/40 border border-gray-200 dark:border-white/10 rounded-xl p-3 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Coins className="text-yellow-500 dark:text-yellow-400" size={16} />
                            <div>
                                <p className="text-xs font-bold text-gray-900 dark:text-white">Use Tokens</p>
                                <p className="text-[9px] text-gray-500 dark:text-gray-400">Bal: {userMT} (Max -Rs.{maxTokenDiscount})</p>
                            </div>
                        </div>
                        <button 
                            onClick={() => setUseTokens(!useTokens)}
                            className={`w-9 h-5 rounded-full p-0.5 transition-colors ${useTokens ? 'bg-neon-green' : 'bg-gray-400 dark:bg-gray-700'}`}
                        >
                            <div className={`w-4 h-4 bg-white rounded-full shadow transition-transform ${useTokens ? 'translate-x-4' : ''}`} />
                        </button>
                    </div>

                    {useTokens && (
                        <div className="flex justify-between text-sm text-neon-green font-bold">
                            <span>Token Discount</span>
                            <span>-Rs. {tokenDiscount}</span>
                        </div>
                    )}

                    <div className="h-[1px] bg-gray-200 dark:bg-white/10 my-2"/>
                    <div className="flex justify-between text-lg font-bold text-gray-900 dark:text-white">
                       <span>Total</span>
                       <span>Rs. {Math.floor(total).toLocaleString()}</span>
                    </div>
                    <button 
                      onClick={handleCheckoutAll}
                      className="w-full py-4 mt-4 bg-gradient-to-r from-neon-green to-emerald-600 text-black font-bold rounded-xl shadow-[0_0_20px_rgba(57,255,20,0.3)] hover:scale-[1.02] transition-transform"
                    >
                       Checkout All via WhatsApp
                    </button>
                    <p className="text-[10px] text-gray-500 text-center mt-2">
                       You will be redirected to chat with each vendor separately.
                    </p>
                 </div>
             </div>
          </div>
       )}
    </div>
  );
}

export default CartPage;
