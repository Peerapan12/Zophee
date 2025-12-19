
import React from 'react';
import { USER_AVATAR } from '../constants';
import { AppView } from '../types';

interface NavbarProps {
  onToggleSidebar?: () => void;
  currentView: AppView;
  onViewChange: (view: AppView) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar, currentView, onViewChange }) => {
  return (
    <header className="flex flex-shrink-0 items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 py-3 z-30">
      <div className="flex items-center gap-4 text-slate-900 dark:text-white">
        <button 
          onClick={onToggleSidebar}
          className="lg:hidden p-2 -ml-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>
        <div 
          className="size-8 flex items-center justify-center text-primary cursor-pointer"
          onClick={() => onViewChange('home')}
        >
          <span className="material-symbols-outlined text-3xl">meeting_room</span>
        </div>
        <h2 
          className="text-slate-900 dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] cursor-pointer"
          onClick={() => onViewChange('home')}
        >
          RoomBooker
        </h2>
      </div>
      
      <div className="flex items-center gap-8">
        <nav className="hidden md:flex items-center gap-6">
          <button 
            onClick={() => onViewChange('home')}
            className={`text-sm font-medium transition-colors ${currentView === 'home' ? 'text-primary' : 'text-slate-600 dark:text-slate-400 hover:text-primary'}`}
          >
            Find Rooms
          </button>
          <button 
            onClick={() => onViewChange('bookings')}
            className={`text-sm font-medium transition-colors ${currentView === 'bookings' ? 'text-primary' : 'text-slate-600 dark:text-slate-400 hover:text-primary'}`}
          >
            My Bookings
          </button>
        </nav>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={() => window.location.reload()}
            className="flex items-center justify-center rounded-lg h-9 px-4 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <span className="truncate">Log Out</span>
          </button>
          <div 
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-9 ring-2 ring-slate-100 dark:ring-slate-700 cursor-pointer"
            style={{ backgroundImage: `url("${USER_AVATAR}")` }}
            title="User Profile"
          />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
