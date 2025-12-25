
import React from 'react';
import { X, Download, CheckCircle, Clock, AlertTriangle, Package, XCircle } from 'lucide-react';
import { Order } from '../types';

interface ReceiptModalProps {
  order: Order;
  onClose: () => void;
}

const ReceiptModal: React.FC<ReceiptModalProps> = ({ order, onClose }) => {
  const handleDownload = () => {
    alert("Downloading Receipt PDF... (Simulation)");
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'DELIVERED':
      case 'CONFIRMED':
      case 'SHIPPED': return 'text-green-500 border-green-500 bg-green-500/10';
      case 'CANCELLED': return 'text-red-500 border-red-500 bg-red-500/10';
      default: return 'text-yellow-500 border-yellow-500 bg-yellow-500/10';
    }
  };

  const getWatermark = () => {
    if (order.status === 'CANCELLED') return 'CANCELLED';
    if (['CONFIRMED', 'SHIPPED', 'DELIVERED'].includes(order.status)) return 'PAID';
    return 'PENDING';
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div 
        className="w-full max-w-sm bg-white text-black rounded-lg overflow-hidden relative shadow-2xl"
        style={{ fontFamily: 'Courier New, monospace' }} // Receipt font
      >
        {/* Paper jagged edge top */}
        <div className="absolute top-0 left-0 right-0 h-4 bg-[#f0f0f0] bg-[radial-gradient(circle,transparent_50%,#fff_50%)] bg-[length:10px_10px] rotate-180"></div>

        {/* WATERMARK */}
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-6xl font-black opacity-10 -rotate-45 pointer-events-none border-4 rounded-xl px-4 py-2 ${
            order.status === 'CANCELLED' ? 'text-red-600 border-red-600' : 
            order.status === 'PENDING' ? 'text-yellow-600 border-yellow-600' : 'text-green-600 border-green-600'
        }`}>
           {getWatermark()}
        </div>

        <div className="p-6 pt-10 relative z-10">
           <div className="flex justify-between items-start mb-6 border-b-2 border-dashed border-gray-300 pb-4">
              <div>
                 <h2 className="text-2xl font-bold uppercase tracking-tighter">Milijuli</h2>
                 <p className="text-xs text-gray-500">Premium Thrift Marketplace</p>
                 <p className="text-xs text-gray-500">Kathmandu, Nepal</p>
              </div>
              <div className="text-right">
                 <p className="text-xs text-gray-500">RECEIPT</p>
                 <p className="text-sm font-bold">#{order.id.slice(0, 8).toUpperCase()}</p>
              </div>
           </div>

           <div className="space-y-4 mb-6 text-sm">
              <div className="flex justify-between">
                 <span className="text-gray-600">Date</span>
                 <span className="font-bold">{order.date}</span>
              </div>
              <div className="flex justify-between">
                 <span className="text-gray-600">Vendor</span>
                 <span className="font-bold">{order.product.vendor.name}</span>
              </div>
              <div className="flex justify-between">
                 <span className="text-gray-600">Status</span>
                 <span className={`text-xs px-2 py-0.5 rounded font-bold border ${getStatusColor(order.status)}`}>
                    {order.status}
                 </span>
              </div>
           </div>

           <div className="border-t-2 border-dashed border-gray-300 py-4 mb-4">
              <div className="flex justify-between mb-2">
                 <span className="font-bold">{order.product.title}</span>
                 <span>Rs. {order.product.price.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-500 text-xs mb-1">
                 <span>Subtotal</span>
                 <span>Rs. {order.product.price.toLocaleString()}</span>
              </div>
              {order.discount && (
                 <div className="flex justify-between text-green-600 text-xs mb-1">
                    <span>Discount (Gamification)</span>
                    <span>-{order.discount}%</span>
                 </div>
              )}
              {order.tokensUsed && (
                 <div className="flex justify-between text-green-600 text-xs mb-1">
                    <span>Token Redemption</span>
                    <span>-{order.tokensUsed} Coins</span>
                 </div>
              )}
              <div className="flex justify-between text-gray-500 text-xs">
                 <span>Service Fee</span>
                 <span>Rs. 0</span>
              </div>
           </div>

           <div className="flex justify-between text-xl font-bold border-t-2 border-black pt-4 mb-8">
              <span>TOTAL</span>
              <span>Rs. {order.total.toLocaleString()}</span>
           </div>

           <div className="space-y-3 print:hidden">
              <button 
                onClick={handleDownload}
                className="w-full py-3 bg-black text-white font-bold rounded-lg flex items-center justify-center gap-2 hover:opacity-80 transition-opacity"
              >
                 <Download size={18} /> Download PDF
              </button>
              <button 
                onClick={onClose}
                className="w-full py-3 bg-gray-100 text-gray-600 font-bold rounded-lg hover:bg-gray-200 transition-colors"
              >
                 Close
              </button>
           </div>
           
           <div className="mt-6 text-center text-[10px] text-gray-400 font-mono">
              Generated automatically by Milijuli System.<br/>
              Transaction verified.
           </div>
        </div>

        {/* Paper jagged edge bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-4 bg-[#f0f0f0] bg-[radial-gradient(circle,transparent_50%,#fff_50%)] bg-[length:10px_10px]"></div>
      </div>
    </div>
  );
};

export default ReceiptModal;
