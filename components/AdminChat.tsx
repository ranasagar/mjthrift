
import React, { useState, useEffect, useRef } from 'react';
import { Send, User, Shield } from 'lucide-react';
import { AdminMessage } from '../types';

interface AdminChatProps {
  messages: AdminMessage[];
  currentUserId: 'ADMIN' | 'VENDOR'; // Determines sender perspective
  onSendMessage: (text: string) => void;
  title: string;
}

const AdminChat: React.FC<AdminChatProps> = ({ messages, currentUserId, onSendMessage, title }) => {
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    onSendMessage(input);
    setInput('');
  };

  return (
    <div className="flex flex-col h-[600px] bg-black border border-white/10 rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="p-4 bg-white/5 border-b border-white/10 flex items-center gap-3">
        <div className="p-2 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg text-white">
          {currentUserId === 'ADMIN' ? <User size={20} /> : <Shield size={20} />}
        </div>
        <div>
           <h3 className="font-bold text-white">{title}</h3>
           <p className="text-xs text-gray-400">Official Support Channel</p>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
           <div className="text-center text-gray-500 text-sm mt-10">
              Start a conversation with support.
           </div>
        ) : (
           messages.map(msg => {
             const isMe = msg.sender === currentUserId;
             return (
               <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                 <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                    isMe 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-white/10 text-gray-200 rounded-tl-none'
                 }`}>
                   {msg.text}
                 </div>
               </div>
             );
           })
        )}
      </div>

      {/* Input */}
      <div className="p-3 bg-white/5 border-t border-white/10 flex gap-2">
        <input 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Type a message..."
          className="flex-1 bg-black border border-white/10 rounded-xl px-4 text-sm text-white focus:border-blue-500 outline-none"
        />
        <button onClick={handleSend} className="p-3 bg-blue-600 rounded-xl text-white hover:bg-blue-500">
          <Send size={18} />
        </button>
      </div>
    </div>
  );
};

export default AdminChat;
