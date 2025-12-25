
import React, { useState } from 'react';
import { X, QrCode, CheckCircle, Smartphone } from 'lucide-react';

interface TokenTopUpModalProps {
  onClose: () => void;
  onTopUp: (amount: number, method: 'ESEWA' | 'KHALTI' | 'FONEPAY') => void;
}

const PACKAGES = [
  { amount: 100, cost: 50, label: 'Starter' },
  { amount: 500, cost: 200, label: 'Popular', popular: true },
  { amount: 1000, cost: 350, label: 'Pro Value' },
  { amount: 5000, cost: 1500, label: 'Whale' },
];

const TokenTopUpModal: React.FC<TokenTopUpModalProps> = ({ onClose, onTopUp }) => {
  const [selectedPkg, setSelectedPkg] = useState(PACKAGES[1]);
  const [step, setStep] = useState(1);
  const [method, setMethod] = useState<'ESEWA' | 'KHALTI' | 'FONEPAY'>('FONEPAY');
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = () => {
    setIsProcessing(true);
    // Simulate verification delay
    setTimeout(() => {
      setIsProcessing(false);
      onTopUp(selectedPkg.amount, method);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-xl p-4 animate-in fade-in duration-300">
      <div className="w-full max-w-sm bg-white dark:bg-[#111] border border-gray-200 dark:border-white/10 rounded-3xl overflow-hidden relative shadow-2xl transition-colors">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-black dark:hover:text-white z-10"><X size={20}/></button>
        
        {step === 1 ? (
          <div className="p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
               <div className="w-8 h-8 rounded-full bg-neon-green/20 flex items-center justify-center text-neon-green"><Smartphone size={18}/></div>
               Top Up Tokens
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-xs mb-6">Buy Milijuli Tokens (MT) to play arcade games and win discounts.</p>

            <div className="grid grid-cols-2 gap-3 mb-6">
               {PACKAGES.map((pkg, i) => (
                 <button 
                   key={i}
                   onClick={() => setSelectedPkg(pkg)}
                   className={`p-4 rounded-xl border relative transition-all ${
                     selectedPkg.amount === pkg.amount 
                     ? 'bg-neon-green/10 border-neon-green shadow-[0_0_15px_rgba(57,255,20,0.2)]' 
                     : 'bg-gray-50 dark:bg-white/5 border-gray-200 dark:border-white/10 hover:border-gray-300 dark:hover:border-white/30'
                   }`}
                 >
                    {pkg.popular && <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-neon-green text-black text-[9px] font-bold px-2 py-0.5 rounded-full">BEST VALUE</div>}
                    <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{pkg.amount} <span className="text-xs text-gray-500">MT</span></div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">Rs. {pkg.cost}</div>
                 </button>
               ))}
            </div>

            <h3 className="text-xs font-bold text-gray-500 uppercase mb-3">Select Payment Method</h3>
            <div className="flex gap-3 mb-8">
               {['FONEPAY', 'ESEWA', 'KHALTI'].map((m) => (
                  <button 
                    key={m}
                    onClick={() => setMethod(m as any)}
                    className={`flex-1 py-3 rounded-xl text-xs font-bold border transition-all ${
                       method === m 
                       ? 'bg-black dark:bg-white text-white dark:text-black border-black dark:border-white' 
                       : 'bg-white dark:bg-black border-gray-200 dark:border-white/20 text-gray-500 hover:border-gray-400'
                    }`}
                  >
                     {m}
                  </button>
               ))}
            </div>

            <button 
               onClick={() => setStep(2)}
               className="w-full py-4 bg-neon-green text-black font-bold rounded-xl shadow-lg shadow-neon-green/20 hover:scale-[1.02] transition-transform"
            >
               Proceed to Pay Rs. {selectedPkg.cost}
            </button>
          </div>
        ) : (
          <div className="p-6 text-center">
             <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Scan to Pay</h2>
             
             <div className="w-48 h-48 mx-auto bg-white p-2 rounded-xl mb-6 relative group border border-gray-200 dark:border-transparent">
                <div className="w-full h-full border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                   <QrCode size={100} className="text-black opacity-80" />
                </div>
                {/* Fake Scan Overlay */}
                <div className="absolute top-0 left-0 w-full h-1 bg-red-500 shadow-[0_0_10px_red] animate-[scan_2s_linear_infinite]" />
             </div>

             <div className="mb-8">
                <p className="text-gray-900 dark:text-white font-bold">Rs. {selectedPkg.cost}</p>
                <p className="text-xs text-gray-500">Paying via {method}</p>
             </div>

             <button 
               onClick={handlePayment}
               disabled={isProcessing}
               className="w-full py-4 bg-black dark:bg-white text-white dark:text-black font-bold rounded-xl disabled:opacity-50 flex items-center justify-center gap-2"
            >
               {isProcessing ? (
                  <><div className="w-4 h-4 border-2 border-white/30 dark:border-black/30 border-t-white dark:border-t-black rounded-full animate-spin"/> Verifying...</>
               ) : (
                  <>I Have Paid <CheckCircle size={18}/></>
               )}
            </button>
            <button onClick={() => setStep(1)} className="mt-4 text-xs text-gray-500 hover:text-gray-900 dark:hover:text-white">Cancel Transaction</button>
          </div>
        )}
        
        <style>{`
          @keyframes scan {
            0% { top: 0%; opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { top: 100%; opacity: 0; }
          }
        `}</style>
      </div>
    </div>
  );
};

export default TokenTopUpModal;
