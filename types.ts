
export enum RoomStatus {
  AVAILABLE = 'Available',
  FULLY_BOOKED = 'Fully Booked',
  MAINTENANCE = 'Maintenance'
}

export type EquipmentType = 'Projector' | 'Whiteboard' | 'Video Conference' | 'Catering' | 'WiFi' | 'Power' | 'TV' | 'Audio' | 'Coffee Bar' | 'HD Video';

export interface AvailabilitySlot {
  start: string;
  end: string;
  isBooked: boolean;
  widthPercentage: number;
}

export interface Room {
  id: string;
  name: string;
  location: string;
  pricePerHour: number;
  capacity: number;
  status: RoomStatus;
  image: string;
  equipment: EquipmentType[];
  availability: AvailabilitySlot[];
  isFavorite?: boolean;
}

export interface Booking {
  id: string;
  roomId: string;
  roomName: string;
  date: string;
  startTime: string;
  endTime: string;
  totalPrice: number;
}

export interface SearchFilters {
  date: string;
  startTime: string;
  endTime: string;
  capacity: number | null;
  equipment: EquipmentType[];
}

export type AppView = 'home' | 'bookings';
