
import React from 'react';
import { Room, SearchFilters } from '../types';

interface BookingModalProps {
  room: Room;
  filters: SearchFilters;
  onClose: () => void;
  onConfirm: (bookingData: any) => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ room, filters, onClose, onConfirm }) => {
  const calculateTotal = () => {
    const start = parseInt(filters.startTime.split(':')[0]);
    const end = parseInt(filters.endTime.split(':')[0]);
    const hours = Math.max(1, end - start);
    return hours * room.pricePerHour;
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Confirm Booking</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        
        <div className="p-6 space-y-4">
          <div className="flex gap-4 items-start">
            <div className="size-16 rounded-lg bg-cover bg-center flex-shrink-0" style={{ backgroundImage: `url("${room.image}")` }} />
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white">{room.name}</h4>
              <p className="text-xs text-slate-500">{room.location}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-xl">
              <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">Date</p>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{filters.date}</p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-xl">
              <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">Time</p>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{filters.startTime} - {filters.endTime}</p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm text-slate-500">Rate per hour</span>
              <span className="text-sm font-medium text-slate-900 dark:text-white">${room.pricePerHour}</span>
            </div>
            <div className="flex justify-between items-center text-lg font-black">
              <span className="text-slate-900 dark:text-white">Total Amount</span>
              <span className="text-primary">${calculateTotal()}</span>
            </div>
          </div>
        </div>

        <div className="p-6 bg-slate-50 dark:bg-slate-800/50 flex gap-3">
          <button 
            onClick={onClose}
            className="flex-1 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={() => onConfirm({ 
              totalPrice: calculateTotal(),
              date: filters.date,
              startTime: filters.startTime,
              endTime: filters.endTime
            })}
            className="flex-1 py-3 rounded-xl bg-primary text-white text-sm font-bold shadow-lg shadow-primary/25 hover:bg-blue-600 transition-all active:scale-[0.98]"
          >
            Confirm & Pay
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
