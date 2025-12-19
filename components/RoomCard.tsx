
import React from 'react';
import { Room, RoomStatus } from '../types';

interface RoomCardProps {
  room: Room;
  onBook: (room: Room) => void;
  onToggleFavorite: (roomId: string) => void;
  isFavorite: boolean;
}

const RoomCard: React.FC<RoomCardProps> = ({ room, onBook, onToggleFavorite, isFavorite }) => {
  const isAvailable = room.status === RoomStatus.AVAILABLE;
  const isMaintenance = room.status === RoomStatus.MAINTENANCE;
  const isBooked = room.status === RoomStatus.FULLY_BOOKED;

  const getStatusBadge = () => {
    if (isAvailable) return (
      <div className="absolute top-3 left-3 bg-green-500/90 text-white text-xs font-bold px-2 py-1 rounded backdrop-blur-sm shadow-sm z-10 flex items-center gap-1">
        <span className="material-symbols-outlined text-[14px]">check_circle</span>
        Available
      </div>
    );
    if (isBooked) return (
      <div className="absolute top-3 left-3 bg-red-500/90 text-white text-xs font-bold px-2 py-1 rounded backdrop-blur-sm shadow-sm z-10 flex items-center gap-1">
        <span className="material-symbols-outlined text-[14px]">event_busy</span>
        Fully Booked
      </div>
    );
    if (isMaintenance) return (
      <div className="absolute top-3 left-3 bg-yellow-500/90 text-white text-xs font-bold px-2 py-1 rounded backdrop-blur-sm shadow-sm z-10 flex items-center gap-1">
        <span className="material-symbols-outlined text-[14px]">build</span>
        Maintenance
      </div>
    );
  };

  const iconMap: Record<string, string> = {
    'Projector': 'present_to_all',
    'Whiteboard': 'edit_note',
    'Video Conference': 'videocam',
    'Catering': 'flatware',
    'WiFi': 'wifi',
    'Power': 'power',
    'TV': 'tv',
    'Audio': 'mic',
    'Coffee Bar': 'coffee',
    'HD Video': 'videocam'
  };

  return (
    <article className="group bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full">
      <div className="relative h-48 overflow-hidden">
        {getStatusBadge()}
        <div 
          className={`bg-cover bg-center h-full w-full group-hover:scale-105 transition-transform duration-500 ${isBooked ? 'grayscale' : ''}`}
          style={{ backgroundImage: `url("${room.image}")` }}
        />
        <button 
          onClick={() => onToggleFavorite(room.id)}
          className={`absolute bottom-3 right-3 size-8 backdrop-blur-md rounded-full flex items-center justify-center transition-all ${
            isFavorite ? 'bg-white text-red-500' : 'bg-white/20 text-white hover:bg-white hover:text-red-500'
          }`}
        >
          <span className={`material-symbols-outlined text-[18px] ${isFavorite ? 'fill-1' : ''}`} style={{ fontVariationSettings: isFavorite ? "'FILL' 1" : "" }}>
            favorite
          </span>
        </button>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">{room.name}</h3>
            <p className="text-xs text-slate-500 font-medium mt-1">{room.location}</p>
          </div>
          <span className={`text-lg font-bold ${isAvailable ? 'text-primary' : 'text-slate-400'}`}>
            ${room.pricePerHour}<span className="text-xs text-slate-400 font-normal">/hr</span>
          </span>
        </div>

        <div className="flex flex-wrap gap-2 my-4">
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 text-xs font-medium">
            <span className="material-symbols-outlined text-[16px]">group</span>
            <span>{room.capacity}</span>
          </div>
          {room.equipment.map(item => (
            <div key={item} className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 text-xs font-medium">
              <span className="material-symbols-outlined text-[16px]">{iconMap[item] || 'category'}</span>
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="mt-auto">
          {!isMaintenance && (
            <div className="flex justify-between items-end mb-2">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Availability Today</p>
              <p className="text-xs text-slate-400">08:00 - 18:00</p>
            </div>
          )}

          {isMaintenance ? (
            <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg mb-4">
              <p className="text-xs text-yellow-800 dark:text-yellow-200 flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[14px]">info</span>
                Unavailable for booking due to scheduled maintenance.
              </p>
            </div>
          ) : (
            <div className="h-2.5 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden flex mb-5 ring-1 ring-slate-200 dark:ring-slate-600">
              {room.availability.map((slot, idx) => (
                <div 
                  key={idx}
                  className={`h-full ${slot.isBooked ? 'bg-slate-300 dark:bg-slate-600' : 'bg-primary'}`}
                  style={{ width: `${slot.widthPercentage}%` }}
                  title={`${slot.start} - ${slot.end} ${slot.isBooked ? 'Booked' : 'Available'}`}
                />
              ))}
            </div>
          )}

          {isAvailable ? (
            <button 
              onClick={() => onBook(room)}
              className="w-full py-2.5 rounded-lg bg-primary hover:bg-blue-600 text-white text-sm font-bold transition-colors shadow-sm active:scale-[0.98]"
            >
              Book Now
            </button>
          ) : isBooked ? (
            <button className="w-full py-2.5 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-400 dark:text-slate-500 text-sm font-bold cursor-not-allowed">
              Fully Booked
            </button>
          ) : (
            <button className="w-full py-2.5 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-400 dark:text-slate-500 text-sm font-bold cursor-not-allowed" disabled>
              Maintenance Mode
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

export default RoomCard;
