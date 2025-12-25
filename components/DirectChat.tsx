
import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Send, Store, MoreVertical, Phone } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { Vendor, Message, MessageSender, VendorStatus } from '../types';

interface DirectChatProps {
  vendors: Vendor[];
}

const DirectChat: React.FC<DirectChatProps> = ({ vendors }) => {
  const navigate = useNavigate();
  const { vendorId } = useParams();
  const scrollRef = useRef<HTMLDivElement>(null);

  const vendor = vendors.find(v => v.id === vendorId);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: `Namaste! Welcome to ${vendor?.name || 'our shop'}. How can we help you today?`,
      sender: MessageSender.VENDOR,
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const handleBack = () => {
    if (window.history.state && window.history.state.idx > 0) {
        navigate(-1);
    } else {
        navigate('/chat');
    }
  };

  if (!vendor) return <div className="p-10 text-center text-gray-500 dark:text-white">Vendor not found</div>;

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: MessageSender.USER,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');

    // Simulate Vendor Reply
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        text: "Thanks for the message! We'll get back to you shortly.",
        sender: MessageSender.VENDOR,
        timestamp: new Date()
      }]);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-[100dvh] bg-gray-50 dark:bg-[#050505] transition-colors duration-300">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-white/5 flex items-center justify-between bg-white/80 dark:bg-black/50 backdrop-blur-md z-10 sticky top-0 pt-safe-top">
        <div className="flex items-center gap-3">
           <button onClick={handleBack} className="text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-white/10 p-2 rounded-full active:scale-95 transition-transform">
             <ArrowLeft size={20} />
           </button>
           <div className="relative cursor-pointer" onClick={() => navigate(`/shop/${vendor.id}`)}>
             <img src={vendor.avatar} className="w-10 h-10 rounded-full border border-gray-200 dark:border-white/10 object-cover" />
             {vendor.status === VendorStatus.ONLINE && (
                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-neon-green rounded-full border-2 border-white dark:border-black"></div>
             )}
           </div>
           <div className="cursor-pointer" onClick={() => navigate(`/shop/${vendor.id}`)}>
             <p className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-1">
                {vendor.name}
             </p>
             <p className="text-xs text-gray-500 dark:text-gray-400">
                {vendor.status === VendorStatus.ONLINE ? 'Online' : 'Offline'}
             </p>
           </div>
        </div>
        <div className="flex gap-2">
            <button onClick={() => navigate(`/shop/${vendor.id}`)} className="p-2 bg-gray-100 dark:bg-white/5 rounded-full text-gray-600 dark:text-white hover:bg-gray-200 dark:hover:bg-white/10">
                <Store size={20} />
            </button>
            <button className="p-2 bg-gray-100 dark:bg-white/5 rounded-full text-gray-600 dark:text-white hover:bg-gray-200 dark:hover:bg-white/10">
                <Phone size={20} />
            </button>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === MessageSender.USER ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[75%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
              msg.sender === MessageSender.USER 
                ? 'bg-gradient-to-br from-neon-pink to-purple-800 text-white rounded-tr-none' 
                : 'bg-white dark:bg-white/10 text-gray-800 dark:text-gray-200 rounded-tl-none border border-gray-200 dark:border-white/5'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="p-4 bg-white dark:bg-[#0a0a0a] border-t border-gray-200 dark:border-white/5 pb-safe-bottom z-20">
        <div className="flex gap-3 items-center">
          <input 
            type="text" 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 bg-gray-100 dark:bg-black border border-gray-200 dark:border-white/10 rounded-full px-5 py-3.5 text-sm focus:border-neon-pink focus:outline-none focus:ring-1 focus:ring-neon-pink/50 transition-all placeholder:text-gray-500 dark:placeholder:text-gray-600 text-gray-900 dark:text-white"
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <button 
            onClick={handleSend}
            className="p-3.5 bg-neon-pink rounded-full text-black hover:opacity-90 hover:scale-105 transition-all shadow-lg shadow-neon-pink/20"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DirectChat;
