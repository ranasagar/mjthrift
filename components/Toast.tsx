import React, { useEffect } from 'react';
import { CheckCircle, XCircle, Info, AlertTriangle, X } from 'lucide-react';
import { Toast, ToastType } from '../types';

interface ToastContainerProps {
  toasts: Toast[];
  removeToast: (id: string) => void;
}

const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, removeToast }) => {
  return (
    <div className="fixed top-4 left-0 right-0 z-[100] flex flex-col items-center gap-3 pointer-events-none px-4">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onRemove={removeToast} />
      ))}
    </div>
  );
};

interface ToastItemProps {
  toast: Toast;
  onRemove: (id: string) => void;
}

const ToastItem: React.FC<ToastItemProps> = ({ toast, onRemove }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove(toast.id);
    }, 3000);
    return () => clearTimeout(timer);
  }, [toast.id, onRemove]);

  const styles = {
    SUCCESS: { icon: CheckCircle, color: 'text-neon-green', border: 'border-neon-green', bg: 'bg-green-900/40' },
    ERROR: { icon: XCircle, color: 'text-red-500', border: 'border-red-500', bg: 'bg-red-900/40' },
    INFO: { icon: Info, color: 'text-neon-blue', border: 'border-neon-blue', bg: 'bg-blue-900/40' },
    WARNING: { icon: AlertTriangle, color: 'text-yellow-400', border: 'border-yellow-400', bg: 'bg-yellow-900/40' },
  };

  const style = styles[toast.type];
  const Icon = style.icon;

  return (
    <div 
      className={`pointer-events-auto flex items-center gap-3 min-w-[300px] max-w-sm w-full p-4 rounded-xl border ${style.border} ${style.bg} backdrop-blur-md shadow-lg animate-in slide-in-from-top-4 fade-in duration-300`}
    >
      <Icon size={20} className={style.color} />
      <p className="flex-1 text-sm font-bold text-white">{toast.message}</p>
      <button onClick={() => onRemove(toast.id)} className="text-white/50 hover:text-white">
        <X size={16} />
      </button>
    </div>
  );
};

export default ToastContainer;