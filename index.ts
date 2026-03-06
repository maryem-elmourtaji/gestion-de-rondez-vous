export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  description: string;
  image: string;
  address: string;
  city: string;
  rating: number;
  priceRange: number; // 1-4 (€ to €€€€)
  openingHours: string;
  capacity: number;
}

export interface Reservation {
  id: string;
  restaurantId: string;
  restaurantName: string;
  date: string;
  time: string;
  guests: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  specialRequests?: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}
