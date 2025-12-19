
import React, { useEffect } from 'react';

interface ToastProps {
  message: string;
  type?: 'success' | 'error';
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[200] animate-in slide-in-from-bottom-4 duration-300">
      <div className={`px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 ${
        type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
      }`}>
        <span className="material-symbols-outlined text-[20px]">
          {type === 'success' ? 'check_circle' : 'error'}
        </span>
        <span className="text-sm font-bold">{message}</span>
      </div>
    </div>
  );
};

export default Toast;
