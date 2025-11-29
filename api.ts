import axios from 'axios';
import { Salon, Appointment, TimeSlot } from './types';

// Base API Configuration
const api = axios.create({
  baseURL: 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to add token if exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// API Services
export const salonService = {
  getAll: async (params?: { city?: string; category?: string }): Promise<Salon[]> => {
    // In a real app, this hits the backend. Simulating response for demo if backend is down.
    try {
      const { data } = await api.get('/businesses', { params });
      return data;
    } catch (e) {
      console.warn("API unavailable, returning mock data");
      return MOCK_SALONS;
    }
  },
  getBySlug: async (slug: string): Promise<Salon> => {
    try {
      const { data } = await api.get(`/businesses/${slug}`);
      return data;
    } catch (e) {
       // Mock fallback
       const salon = MOCK_SALONS.find(s => s.slug === slug);
       if (salon) return salon;
       throw e;
    }
  },
  getSlots: async (salonId: string, date: string, staffId: string): Promise<TimeSlot[]> => {
    // GET /slots?salonId=...&date=...
    // Mocking logic
    return [
      { time: '10:00', available: true },
      { time: '11:00', available: false },
      { time: '12:00', available: true },
      { time: '14:00', available: true },
      { time: '15:30', available: true },
      { time: '17:00', available: true },
    ];
  }
};

export const appointmentService = {
  create: async (payload: any): Promise<Appointment> => {
    const { data } = await api.post('/appointments', payload);
    return data;
  },
  getMyBookings: async (): Promise<Appointment[]> => {
    try {
        const { data } = await api.get('/appointments/me');
        return data;
    } catch (e) {
        return MOCK_APPOINTMENTS;
    }
  },
  cancel: async (id: string): Promise<void> => {
    await api.patch(`/appointments/${id}/cancel`);
  }
};

export const authService = {
  sendOtp: async (phone: string) => {
    return api.post('/auth/otp', { phone });
  },
  verifyOtp: async (phone: string, code: string) => {
    return api.post('/auth/login', { phone, code });
  }
};


// --- MOCK DATA FOR FALLBACK ---
const MOCK_SALONS: Salon[] = [
  {
    id: '1',
    name: 'سالن زیبایی رویال',
    slug: 'royal-beauty',
    image: 'https://picsum.photos/800/600?random=1',
    address: 'تهران، زعفرانیه، خیابان مقدس اردبیلی',
    city: 'tehran',
    rating: 4.8,
    reviewCount: 124,
    description: 'ارائه دهنده برترین خدمات زیبایی با کادر مجرب و حرفه‌ای در محیطی آرام و لوکس.',
    services: [
      { id: 's1', name: 'کوتاهی مو', duration: 45, price: 250000, category: 'Hair' },
      { id: 's2', name: 'رنگ و مش', duration: 120, price: 1500000, category: 'Hair' },
      { id: 's3', name: 'مانیکور', duration: 30, price: 150000, category: 'Nail' },
    ],
    staff: [
      { id: 'st1', name: 'سارا محمدی', avatar: 'https://picsum.photos/100/100?random=2', specialties: ['Hair'] },
      { id: 'st2', name: 'مریم کاظمی', avatar: 'https://picsum.photos/100/100?random=3', specialties: ['Nail'] },
    ]
  },
  {
    id: '2',
    name: 'کلینیک پوست و مو آریانا',
    slug: 'ariana-clinic',
    image: 'https://picsum.photos/800/600?random=4',
    address: 'اصفهان، خیابان چهارباغ بالا',
    city: 'isfahan',
    rating: 4.5,
    reviewCount: 89,
    description: 'خدمات تخصصی پوست و مو زیر نظر پزشک متخصص.',
    services: [
        { id: 's4', name: 'فیشیال تخصصی', duration: 60, price: 800000, category: 'Skin' },
    ],
    staff: [
        { id: 'st3', name: 'دکتر کریمی', avatar: 'https://picsum.photos/100/100?random=5', specialties: ['Skin'] }
    ]
  }
];

const MOCK_APPOINTMENTS: Appointment[] = [
    {
        id: '100',
        salonId: '1',
        salonName: 'سالن زیبایی رویال',
        serviceName: 'کوتاهی مو',
        staffName: 'سارا محمدی',
        date: new Date().toISOString(),
        time: '14:00',
        status: 'CONFIRMED',
        price: 250000
    }
];
