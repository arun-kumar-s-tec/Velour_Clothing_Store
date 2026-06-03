import React from 'react';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';
import { useUIStore } from '../../store';

export const Toast: React.FC = () => {
  const { toast, hideToast } = useUIStore();

  if (!toast) return null;

  const icons = {
    success: <CheckCircle size={16} className="text-green-600" />,
    error: <XCircle size={16} className="text-velour-rust" />,
    info: <Info size={16} className="text-velour-mocha" />,
  };

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[200] animate-slide-up">
      <div className="flex items-center gap-3 bg-velour-ink text-velour-cream px-5 py-3 shadow-xl min-w-[280px]">
        {icons[toast.type]}
        <span className="font-body text-sm flex-1">{toast.message}</span>
        <button onClick={hideToast} className="text-velour-stone hover:text-velour-cream transition-colors">
          <X size={14} />
        </button>
      </div>
    </div>
  );
};
