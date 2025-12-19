
import React, { useState, useEffect } from 'react';
import { EquipmentType, SearchFilters } from '../types';

interface SidebarProps {
  filters: SearchFilters;
  onFilterChange: (filters: SearchFilters) => void;
  onUpdateSearch: () => void;
  onReset: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ filters, onFilterChange, onUpdateSearch, onReset }) => {
  const [viewDate, setViewDate] = useState(new Date(filters.date));
  
  // Sync view date if filters.date changes from outside (like reset)
  useEffect(() => {
    setViewDate(new Date(filters.date));
  }, [filters.date]);

  const equipmentOptions: EquipmentType[] = [
    'Projector',
    'Whiteboard',
    'Video Conference',
    'Catering'
  ];

  const handleEquipmentToggle = (item: EquipmentType) => {
    const updated = filters.equipment.includes(item)
      ? filters.equipment.filter(e => e !== item)
      : [...filters.equipment, item];
    onFilterChange({ ...filters, equipment: updated });
  };

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const handlePrevMonth = () => {
    const newDate = new Date(viewDate);
    newDate.setMonth(viewDate.getMonth() - 1);
    setViewDate(newDate);
  };

  const handleNextMonth = () => {
    const newDate = new Date(viewDate);
    newDate.setMonth(viewDate.getMonth() + 1);
    setViewDate(newDate);
  };

  const handleDateSelect = (day: number) => {
    const selected = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
    const dateString = selected.toISOString().split('T')[0];
    onFilterChange({ ...filters, date: dateString });
  };

  const renderCalendar = () => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const totalDays = daysInMonth(year, month);
    const startDay = firstDayOfMonth(year, month);
    const prevMonthDays = daysInMonth(year, month - 1);
    
    const calendarDays = [];
    
    // Previous month trailing days
    for (let i = startDay - 1; i >= 0; i--) {
      calendarDays.push(
        <button key={`prev-${i}`} disabled className="size-8 text-xs text-slate-300 dark:text-slate-600 cursor-default">
          {prevMonthDays - i}
        </button>
      );
    }
    
    // Current month days
    for (let d = 1; d <= totalDays; d++) {
      const isSelected = filters.date === `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      calendarDays.push(
        <button 
          key={d} 
          onClick={() => handleDateSelect(d)}
          className={`size-8 text-xs rounded-full flex items-center justify-center font-medium transition-all ${
            isSelected 
            ? 'bg-primary text-white shadow-md shadow-primary/30 font-bold' 
            : 'text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          {d}
        </button>
      );
    }
    
    return calendarDays;
  };

  return (
    <aside className="w-full lg:w-80 flex-shrink-0 flex flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-y-auto h-full">
      <div className="p-5 border-b border-slate-100 dark:border-slate-800">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Search Criteria</h3>
        <p className="text-slate-500 text-sm">Find your perfect space</p>
      </div>
      
      <div className="p-5 space-y-8 flex-1">
        {/* Date Picker Section */}
        <div className="space-y-3">
          <label className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[20px]">calendar_month</span>
            Date
          </label>
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-3">
            <div className="flex items-center justify-between mb-3 px-1">
              <button onClick={handlePrevMonth} className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full text-slate-600 dark:text-slate-400">
                <span className="material-symbols-outlined text-sm">arrow_back_ios</span>
              </button>
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                {months[viewDate.getMonth()]} {viewDate.getFullYear()}
              </span>
              <button onClick={handleNextMonth} className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full text-slate-600 dark:text-slate-400">
                <span className="material-symbols-outlined text-sm">arrow_forward_ios</span>
              </button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center mb-1">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, i) => (
                <span key={i} className="text-xs font-medium text-slate-400">{day}</span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1 text-center">
              {renderCalendar()}
            </div>
          </div>
          <div className="text-[10px] text-slate-400 text-center italic">Selected: {filters.date}</div>
        </div>

        {/* Time & Capacity */}
        <div className="space-y-4">
          <div>
            <label className="text-sm font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[20px]">schedule</span>
              Time Range
            </label>
            <div className="flex items-center gap-2">
              <input 
                className="w-full rounded-lg border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:border-primary focus:ring-primary" 
                type="time" 
                value={filters.startTime}
                onChange={(e) => onFilterChange({ ...filters, startTime: e.target.value })}
              />
              <span className="text-slate-400">-</span>
              <input 
                className="w-full rounded-lg border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:border-primary focus:ring-primary" 
                type="time" 
                value={filters.endTime}
                onChange={(e) => onFilterChange({ ...filters, endTime: e.target.value })}
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[20px]">group</span>
              Capacity
            </label>
            <input 
              className="w-full rounded-lg border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm pl-4 pr-4 focus:border-primary focus:ring-primary" 
              type="number" 
              min="1"
              placeholder="Number of attendees"
              value={filters.capacity || ''}
              onChange={(e) => onFilterChange({ ...filters, capacity: parseInt(e.target.value) || null })}
            />
          </div>
        </div>

        {/* Equipment */}
        <div className="space-y-3">
          <label className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[20px]">devices</span>
            Equipment
          </label>
          <div className="space-y-2">
            {equipmentOptions.map((item) => (
              <label key={item} className="flex items-center gap-3 cursor-pointer group">
                <input 
                  type="checkbox" 
                  checked={filters.equipment.includes(item)}
                  onChange={() => handleEquipmentToggle(item)}
                  className="rounded border-slate-300 text-primary focus:ring-primary h-4 w-4" 
                />
                <span className="text-sm text-slate-600 dark:text-slate-300 group-hover:text-primary transition-colors">
                  {item}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="p-5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
        <button 
          onClick={onUpdateSearch}
          className="w-full rounded-lg bg-primary py-2.5 text-sm font-bold text-white shadow-md shadow-primary/20 hover:bg-blue-600 transition-all active:scale-[0.98]"
        >
          Update Search
        </button>
        <button 
          onClick={onReset}
          className="w-full mt-3 rounded-lg bg-transparent py-2 text-sm font-medium text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
        >
          Reset Filters
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
