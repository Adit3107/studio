export type SportName = 'Cricket' | 'Football' | 'Badminton' | 'Swimming';
export type DayType = 'weekday' | 'weekend' | 'holiday';
export type TimeType = 'before6' | 'after6';

export interface PriceRule {
  dayType: DayType;
  timeType: TimeType;
  amount: number;
}

export interface Sport {
  id: string;
  name: SportName;
  prices: PriceRule[];
}

export interface Venue {
  id: string;
  name: string;
  location: string;
  rating: number;
  totalGames: number;
  sports: Sport[];
  imageUrl: string;
}

export interface Booking {
  id: string;
  venueId: string;
  sportId: string;
  sportName: string;
  date: string; // ISO String
  startTime: string; // "06:00"
  endTime: string; // "07:00"
  price: number;
  venueName: string;
}

const BASE_PRICES: Record<SportName, number> = {
  'Cricket': 800,
  'Football': 1200,
  'Badminton': 400,
  'Swimming': 300,
};

const generatePrices = (sportName: SportName): PriceRule[] => {
  const base = BASE_PRICES[sportName];
  return [
    { dayType: 'weekday', timeType: 'before6', amount: base },
    { dayType: 'weekday', timeType: 'after6', amount: base * 1.5 },
    { dayType: 'weekend', timeType: 'before6', amount: base * 1.25 },
    { dayType: 'weekend', timeType: 'after6', amount: base * 1.8 },
    { dayType: 'holiday', timeType: 'before6', amount: base * 2 },
    { dayType: 'holiday', timeType: 'after6', amount: base * 2.5 },
  ];
};

export const VENUES: Venue[] = [
  {
    id: '1',
    name: 'Pune Turf Arena',
    location: 'Baner, Pune',
    rating: 4.8,
    totalGames: 1250,
    imageUrl: 'https://picsum.photos/seed/turf/600/400',
    sports: [
      { id: 's1', name: 'Football', prices: generatePrices('Football') },
      { id: 's2', name: 'Cricket', prices: generatePrices('Cricket') },
    ],
  },
  {
    id: '2',
    name: 'Baner Sports Club',
    location: 'Baner Main Road, Pune',
    rating: 4.5,
    totalGames: 890,
    imageUrl: 'https://picsum.photos/seed/club/600/400',
    sports: [
      { id: 's3', name: 'Badminton', prices: generatePrices('Badminton') },
      { id: 's4', name: 'Swimming', prices: generatePrices('Swimming') },
      { id: 's5', name: 'Football', prices: generatePrices('Football') },
    ],
  },
  {
    id: '3',
    name: 'Kharadi Badminton Hub',
    location: 'Kharadi, Pune',
    rating: 4.6,
    totalGames: 2100,
    imageUrl: 'https://picsum.photos/seed/badminton/600/400',
    sports: [
      { id: 's6', name: 'Badminton', prices: generatePrices('Badminton') },
    ],
  },
  {
    id: '4',
    name: 'Shivaji Nagar Swimming Pool',
    location: 'Shivaji Nagar, Pune',
    rating: 4.2,
    totalGames: 5600,
    imageUrl: 'https://picsum.photos/seed/pool/600/400',
    sports: [
      { id: 's7', name: 'Swimming', prices: generatePrices('Swimming') },
    ],
  },
];

// Persistent simulation in memory
let bookings: Booking[] = [];

export const getVenues = async () => VENUES;
export const getVenueById = async (id: string) => VENUES.find(v => v.id === id);
export const getBookings = async () => [...bookings];

export const addBooking = async (newBookings: Omit<Booking, 'id'>[]) => {
  const processed = newBookings.map(b => ({ ...b, id: Math.random().toString(36).substr(2, 9) }));
  bookings = [...bookings, ...processed];
  return processed;
};

export const isSlotBooked = (venueId: string, sportId: string, date: string, time: string) => {
  return bookings.some(b => 
    b.venueId === venueId && 
    b.sportId === sportId && 
    b.date === date && 
    b.startTime === time
  );
};
