export interface User {
  id: string;
  name: string;
  phone: string;
}

export interface Service {
  id: string;
  name: string;
  duration: number; // minutes
  price: number;
  category: string;
}

export interface Staff {
  id: string;
  name: string;
  avatar: string;
  specialties: string[];
}

export interface Salon {
  id: string;
  name: string;
  slug: string;
  image: string;
  address: string;
  city: string;
  rating: number;
  reviewCount: number;
  services: Service[];
  staff: Staff[];
  description?: string;
}

export interface TimeSlot {
  time: string; // "14:30"
  available: boolean;
}

export interface Appointment {
  id: string;
  salonId: string;
  salonName: string;
  serviceName: string;
  staffName: string;
  date: string; // ISO
  time: string;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';
  price: number;
}

export interface BookingState {
  step: number;
  salon: Salon | null;
  selectedService: Service | null;
  selectedStaff: Staff | null;
  selectedDate: Date | null;
  selectedTime: string | null;
}
