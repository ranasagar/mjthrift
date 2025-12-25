
import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Send, Gamepad2, Clock, User, Bot, Trash2 } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { Message, MessageSender, HaggleGameType, Product, VendorStatus } from '../types';
import { generateHaggleResponse } from '../services/geminiService';
import HaggleGame from './HaggleGame';
import PaymentModal from './PaymentModal';
import { StorageService } from '../services/storage';

interface HaggleChatProps {
  product: Product | null;
  products: Product[];
  onCreateOrder: (p: Product) => void;
  userMT: number; // New prop
}

const HaggleChat: React.FC<HaggleChatProps> = ({ product, products, onCreateOrder, userMT }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // Find product if passed null (refresh case)
  const activeProduct = product || products.find(p => p.id === id);
  const isVendorOnline = activeProduct?.vendor.status === VendorStatus.ONLINE;
  
  // Storage Key for this specific chat
  const STORAGE_KEY = `chat_history_${id}`;

  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showGame, setShowGame] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [activeDiscount, setActiveDiscount] = useState(0);

  // Load chat history on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Convert string dates back to Date objects
        const hydrated = parsed.map((m: any) => ({ ...m, timestamp: new Date(m.timestamp) }));
        setMessages(hydrated);
      } catch (e) {
        console.error("Failed to load chat", e);
      }
    } else {
      // Default Initial Message
      setMessages([
        { 
          id: '1', 
          text: isVendorOnline 
            ? `Namaste! I'm here. What's your offer for this?` 
            : `Namaste! The owner is away. I'm Milijuli Bot 🤖 here to help.`, 
          sender: MessageSender.VENDOR, 
          timestamp: new Date() 
        }
      ]);
    }
  }, [id, isVendorOnline]);

  // Persist chat history on change
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    }
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, STORAGE_KEY]);

  if (!activeProduct) return <div className="text-gray-500 dark:text-white p-10">Product not found</div>;

  const handleBack = () => {
    if (window.history.state && window.history.state.idx > 0) {
        navigate(-1);
    } else {
        navigate('/');
    }
  };

  const handleClearChat = () => {
    localStorage.removeItem(STORAGE_KEY);
    setMessages([{ 
        id: Date.now().toString(), 
        text: `Chat cleared. Start fresh!`, 
        sender: MessageSender.SYSTEM, 
        timestamp: new Date() 
    }]);
  };

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: MessageSender.USER,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Analyze for offer
    const offerMatch = inputText.match(/(\d+)/);
    const offerAmount = offerMatch ? parseInt(offerMatch[0]) : 0;

    // Simulate different delays for Human (Online) vs Bot (Offline)
    const delay = isVendorOnline ? 2500 + Math.random() * 2000 : 1000;

    // AI Response
    try {
        await new Promise(r => setTimeout(r, delay));
        
        let replyText = await generateHaggleResponse(
            [...messages, userMsg], 
            activeProduct, 
            offerAmount || activeProduct.price,
            isVendorOnline
        );

        let gameInvite: HaggleGameType | undefined = undefined;
        // Logic to trigger game invite
        if (replyText.toLowerCase().includes('game') || replyText.toLowerCase().includes('spin') || Math.random() > 0.8) {
            gameInvite = HaggleGameType.SPIN_WHEEL; // Generic Trigger
        }

        const botMsg: Message = {
            id: (Date.now() + 1).toString(),
            text: replyText,
            sender: MessageSender.VENDOR,
            timestamp: new Date(),
            gameInvite
        };

        setMessages(prev => [...prev, botMsg]);
    } catch (e) {
        console.error(e);
    } finally {
        setIsTyping(false);
    }
  };

  const handleGameComplete = (discount: number) => {
    setShowGame(false);
    const winMsg: Message = {
        id: Date.now().toString(),
        text: `I won ${discount}% discount! Deal?`,
        sender: MessageSender.USER,
        timestamp: new Date(),
        gameResult: `${discount}% OFF`,
        gameDiscount: discount
    };
    setMessages(prev => [...prev, winMsg]);
    setIsTyping(true);
    
    setTimeout(() => {
        const finalPrice = Math.floor(activeProduct.price * (1 - discount/100));
        const botMsg: Message = {
            id: (Date.now() + 1).toString(),
            text: isVendorOnline 
              ? `Wow, nice skills! Fine, Rs. ${finalPrice} it is. Deal! 🤝` 
              : `Protocol accepted. Discount applied. New Price: Rs. ${finalPrice}.`,
            sender: MessageSender.VENDOR,
            timestamp: new Date(),
            isOffer: true,
            offerAmount: finalPrice,
            gameDiscount: discount
        };
        setMessages(prev => [...prev, botMsg]);
        setIsTyping(false);
    }, 1500);
  };

  const handleAcceptOffer = (amount: number, discount: number) => {
      setActiveDiscount(discount);
      setShowPayment(true);
  };

  return (
    <div className="flex flex-col h-[100dvh] bg-gray-50 dark:bg-[#050505] max-w-2xl mx-auto border-x border-gray-200 dark:border-white/5 transition-colors duration-300">
       <div className="p-4 bg-white/80 dark:bg-white/5 border-b border-gray-200 dark:border-white/10 flex justify-between items-center backdrop-blur-md sticky top-0 z-10 pt-safe-top">
          <div className="flex items-center gap-3">
             <button onClick={handleBack} className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full active:scale-95 transition-transform"><ArrowLeft size={20} className="text-gray-900 dark:text-white"/></button>
             <div className="relative">
               <img src={activeProduct.vendor.avatar} className="w-10 h-10 rounded-full border border-gray-200 dark:border-white/10" />
               <div className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white dark:border-black ${isVendorOnline ? 'bg-neon-green' : 'bg-gray-500'}`}></div>
             </div>
             <div>
                <h3 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-1">{activeProduct.vendor.name}</h3>
                <p className="text-xs text-neon-pink">Haggling for {activeProduct.title}</p>
             </div>
          </div>
          <div className="flex gap-2">
            <button onClick={handleClearChat} className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-500/10 rounded-full">
                <Trash2 size={16}/>
            </button>
            <button onClick={() => setShowPayment(true)} className="px-4 py-2 bg-neon-green text-black font-bold text-xs rounded-full hover:scale-105 transition-transform">
                Buy Now
            </button>
          </div>
       </div>
       
       {/* Vendor Offline Warning */}
       {!isVendorOnline && (
          <div className="px-4 py-2 bg-purple-500/10 border-b border-purple-500/20 text-purple-600 dark:text-purple-400 text-xs font-bold text-center flex items-center justify-center gap-2">
             <Bot size={12} /> Auto-Negotiation Mode Active
          </div>
       )}

       <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={scrollRef}>
          {/* Product Snippet */}
          <div className="flex gap-4 p-3 bg-white dark:bg-white/5 rounded-xl border border-gray-200 dark:border-white/10 mb-6 shadow-sm">
             <img src={activeProduct.image} className="w-16 h-16 rounded-lg object-cover" />
             <div>
                <p className="font-bold text-gray-900 dark:text-white">{activeProduct.title}</p>
                <p className="text-gray-500 dark:text-gray-400 text-xs">Listed Price: Rs. {activeProduct.price}</p>
             </div>
          </div>

          {messages.map((msg) => (
             <div key={msg.id} className={`flex flex-col ${msg.sender === MessageSender.USER ? 'items-end' : (msg.sender === MessageSender.SYSTEM ? 'items-center' : 'items-start')}`}>
                {msg.sender === MessageSender.SYSTEM ? (
                    <span className="text-[10px] text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-white/5 px-3 py-1 rounded-full">{msg.text}</span>
                ) : (
                    <div className={`max-w-[80%] p-4 rounded-2xl text-sm ${msg.sender === MessageSender.USER ? 'bg-neon-pink text-black rounded-tr-none' : 'bg-white dark:bg-white/10 text-gray-800 dark:text-white rounded-tl-none border border-gray-200 dark:border-white/10'}`}>
                    {msg.text}
                    </div>
                )}
                
                {/* Updated Game Invite Button Text */}
                {msg.gameInvite && (
                   <button onClick={() => setShowGame(true)} className="mt-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl text-white font-bold text-xs flex items-center gap-2 animate-bounce">
                      <Gamepad2 size={16} /> Play Games & Win Discount
                   </button>
                )}
                
                {msg.isOffer && (
                    <button 
                        onClick={() => handleAcceptOffer(msg.offerAmount || 0, msg.gameDiscount || 0)} 
                        className="mt-2 px-4 py-2 bg-neon-green text-black rounded-xl font-bold text-xs flex items-center gap-2"
                    >
                       Accept Offer: Rs. {msg.offerAmount}
                    </button>
                )}
             </div>
          ))}
          {isTyping && (
             <div className="flex items-center gap-2 ml-2">
                <div className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                <div className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                <span className="text-xs text-gray-500">{isVendorOnline ? 'Vendor is typing...' : 'Bot is thinking...'}</span>
             </div>
          )}
       </div>

       <div className="p-4 bg-white dark:bg-white/5 border-t border-gray-200 dark:border-white/10 pb-safe-bottom">
          <div className="flex gap-2">
             <input 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder={isVendorOnline ? "Message the seller..." : "Talk to the bot..."}
                className="flex-1 bg-gray-100 dark:bg-black border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 text-gray-900 dark:text-white text-sm focus:border-neon-pink outline-none"
             />
             <button onClick={handleSend} className="p-3 bg-neon-pink rounded-xl text-black hover:opacity-80"><Send size={20}/></button>
          </div>
       </div>

       {showGame && <HaggleGame onComplete={handleGameComplete} onClose={() => setShowGame(false)} />}
       {showPayment && (
            <PaymentModal 
                product={activeProduct} 
                discount={activeDiscount}
                onClose={() => setShowPayment(false)} 
                onConfirmOrder={() => onCreateOrder(activeProduct)} 
                userBalance={userMT}
            />
       )}
    </div>
  );
};

export default HaggleChat;
