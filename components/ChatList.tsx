import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MessageCircle, CheckCircle } from 'lucide-react';
import { Vendor, VendorStatus } from '../types';

interface ChatListProps {
  vendors: Vendor[];
}

const ChatList: React.FC<ChatListProps> = ({ vendors }) => {
  const navigate = useNavigate();
  const activeVendors = vendors.filter(v => !v.isSuspended);

  // Mock Data Generators for "History" look
  const getMockLastMessage = (id: string) => {
    const messages = [
      "Is this still available?",
      "Can you do 2500?",
      "Order confirmed! Will ship tomorrow.",
      "Thanks for the purchase!",
      "Let me check the stock...",
      "Deal! 🤝",
      "Sorry, that's too low."
    ];
    // Deterministic pseudo-random based on ID char code
    const index = id.charCodeAt(0) % messages.length;
    return messages[index];
  };

  const getMockTime = (id: string) => {
     const times = ['2m ago', '15m ago', '1h ago', 'Yesterday', '2d ago'];
     const index = id.charCodeAt(1) % times.length;
     return times[index];
  };
  
  const getUnreadCount = (id: string) => {
      return id.charCodeAt(1) % 3; // 0, 1, or 2
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white pb-24 pt-4 px-4 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <MessageCircle className="text-neon-pink" /> Inbox
        </h1>
        <div className="p-2 bg-white/5 rounded-full hover:bg-white/10 cursor-pointer">
           <Search size={20} className="text-gray-400" />
        </div>
      </div>

      {/* "New Chat" Horizontal List (Online Vendors) */}
      <div className="mb-6">
         <h2 className="text-xs font-bold text-gray-500 uppercase mb-3 tracking-widest">Active Now</h2>
         <div className="flex gap-4 overflow-x-auto hide-scrollbar -mx-4 px-4">
            {activeVendors.filter(v => v.status === VendorStatus.ONLINE).map(vendor => (
               <div 
                  key={vendor.id} 
                  onClick={() => navigate(`/chat/vendor/${vendor.id}`)}
                  className="flex flex-col items-center gap-1 cursor-pointer min-w-[64px]"
               >
                  <div className="relative">
                     <img src={vendor.avatar} className="w-14 h-14 rounded-full border-2 border-neon-green p-0.5 object-cover" />
                     <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-neon-green rounded-full border-2 border-black" />
                  </div>
                  <span className="text-[10px] font-bold text-gray-300 w-16 truncate text-center">{vendor.name}</span>
               </div>
            ))}
         </div>
      </div>

      {/* Chat History List */}
      <h2 className="text-xs font-bold text-gray-500 uppercase mb-3 tracking-widest">Recent Chats</h2>
      <div className="space-y-1">
         {activeVendors.length === 0 ? (
             <div className="text-center py-10 text-gray-600">No messages yet.</div>
         ) : (
             activeVendors.map(vendor => {
                const unread = getUnreadCount(vendor.id);
                const lastMsg = getMockLastMessage(vendor.id);
                const time = getMockTime(vendor.id);

                return (
                  <div 
                     key={vendor.id}
                     onClick={() => navigate(`/chat/vendor/${vendor.id}`)}
                     className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors cursor-pointer border-b border-white/5"
                  >
                     <div className="relative">
                        <img src={vendor.avatar} className="w-12 h-12 rounded-full object-cover bg-gray-800" />
                        {vendor.status === VendorStatus.ONLINE && (
                           <div className="absolute bottom-0 right-0 w-3 h-3 bg-neon-green rounded-full border-2 border-black" />
                        )}
                     </div>
                     
                     <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-baseline mb-1">
                           <h3 className="font-bold text-sm text-white truncate flex items-center gap-1">
                              {vendor.name}
                              {vendor.verified && <CheckCircle size={12} className="text-blue-500" fill="currentColor" color="black"/>}
                           </h3>
                           <span className={`text-[10px] ${unread > 0 ? 'text-neon-pink font-bold' : 'text-gray-500'}`}>{time}</span>
                        </div>
                        <p className={`text-xs truncate ${unread > 0 ? 'text-white font-bold' : 'text-gray-500'}`}>
                           {lastMsg}
                        </p>
                     </div>

                     {unread > 0 && (
                        <div className="w-5 h-5 rounded-full bg-neon-pink flex items-center justify-center">
                           <span className="text-[10px] font-bold text-black">{unread}</span>
                        </div>
                     )}
                  </div>
                );
             })
         )}
      </div>
    </div>
  );
};

export default ChatList;