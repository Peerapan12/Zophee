
import React, { useState, useMemo, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import RoomCard from './components/RoomCard';
import BookingModal from './components/BookingModal';
import Toast from './components/Toast';
import { ROOMS_DATA } from './constants';
import { SearchFilters, Room, AppView, Booking, RoomStatus } from './types';

const App: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [favorites, setFavorites] = useState<string[]>(['1']);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selectedRoomForBooking, setSelectedRoomForBooking] = useState<Room | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const [filters, setFilters] = useState<SearchFilters>({
    date: '2025-01-01',
    startTime: '09:00',
    endTime: '11:00',
    capacity: null,
    equipment: []
  });

  const [activeFilters, setActiveFilters] = useState<SearchFilters>(filters);

  // Derive rooms based on current view and filters
  const displayRooms = useMemo(() => {
    if (currentView === 'bookings') {
      const bookedIds = bookings.map(b => b.roomId);
      return ROOMS_DATA.filter(room => bookedIds.includes(room.id));
    }

    return ROOMS_DATA.filter(room => {
      if (activeFilters.capacity && room.capacity < activeFilters.capacity) return false;
      if (activeFilters.equipment.length > 0) {
        if (!activeFilters.equipment.every(e => room.equipment.includes(e))) return false;
      }
      return true;
    });
  }, [activeFilters, currentView, bookings]);

  const handleToggleFavorite = (roomId: string) => {
    setFavorites(prev => 
      prev.includes(roomId) ? prev.filter(id => id !== roomId) : [...prev, roomId]
    );
  };

  const handleUpdateSearch = () => {
    setActiveFilters(filters);
    setIsSidebarOpen(false);
    setToast({ message: "Search updated", type: "success" });
  };

  const handleReset = () => {
    const defaultFilters = {
      date: '2025-01-01',
      startTime: '09:00',
      endTime: '11:00',
      capacity: null,
      equipment: []
    };
    setFilters(defaultFilters);
    setActiveFilters(defaultFilters);
  };

  const handleBookConfirm = (bookingData: any) => {
    if (!selectedRoomForBooking) return;

    const newBooking: Booking = {
      id: Math.random().toString(36).substr(2, 9),
      roomId: selectedRoomForBooking.id,
      roomName: selectedRoomForBooking.name,
      ...bookingData
    };

    setBookings(prev => [...prev, newBooking]);
    setSelectedRoomForBooking(null);
    setToast({ message: `Successfully booked ${selectedRoomForBooking.name}!`, type: "success" });
  };

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden bg-background-light dark:bg-background-dark">
      <Navbar 
        currentView={currentView} 
        onViewChange={setCurrentView} 
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} 
      />
      
      <div className="flex flex-1 overflow-hidden">
        {/* Mobile Sidebar Overlay */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Sidebar - only show in home view */}
        {currentView === 'home' && (
          <div className={`
            fixed inset-y-0 left-0 z-50 w-80 transform transition-transform duration-300 lg:relative lg:translate-x-0
            ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          `}>
            <Sidebar 
              filters={filters} 
              onFilterChange={setFilters} 
              onUpdateSearch={handleUpdateSearch}
              onReset={handleReset}
            />
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col min-w-0 bg-background-light dark:bg-background-dark overflow-y-auto">
          <div className="p-6 sm:p-8 pb-4">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight mb-1">
              {currentView === 'home' ? 'Find Your Workspace' : 'My Current Bookings'}
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              {currentView === 'home' 
                ? `Exploring ${displayRooms.length} workspaces available on ${activeFilters.date}`
                : `You have ${bookings.length} active reservations.`}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 p-6 sm:p-8 pt-2">
            {displayRooms.length > 0 ? (
              displayRooms.map((room) => (
                <RoomCard 
                  key={room.id} 
                  room={room} 
                  onBook={setSelectedRoomForBooking}
                  onToggleFavorite={handleToggleFavorite}
                  isFavorite={favorites.includes(room.id)}
                />
              ))
            ) : (
              <div className="col-span-full py-20 flex flex-col items-center justify-center text-slate-400">
                <span className="material-symbols-outlined text-6xl mb-4">
                  {currentView === 'home' ? 'search_off' : 'event_note'}
                </span>
                <p className="text-lg font-medium">
                  {currentView === 'home' 
                    ? 'No rooms match your search criteria' 
                    : 'You haven\'t booked any rooms yet'}
                </p>
                {currentView === 'home' ? (
                  <button onClick={handleReset} className="mt-4 text-primary font-bold hover:underline">
                    Clear all filters
                  </button>
                ) : (
                  <button onClick={() => setCurrentView('home')} className="mt-4 text-primary font-bold hover:underline">
                    Find a room to book
                  </button>
                )}
              </div>
            )}
          </div>
          
          <footer className="mt-auto p-8 border-t border-slate-200 dark:border-slate-800 text-center">
            <p className="text-slate-400 text-xs">
              &copy; 2023 RoomBooker Inc. • Modern Room Management System
            </p>
          </footer>
        </main>
      </div>

      {/* Modals & Overlays */}
      {selectedRoomForBooking && (
        <BookingModal 
          room={selectedRoomForBooking}
          filters={activeFilters}
          onClose={() => setSelectedRoomForBooking(null)}
          onConfirm={handleBookConfirm}
        />
      )}

      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  );
};

export default App;
