import { TravelPackage, User } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Travel Expert Agency',
    email: 'agent@example.com',
    role: 'agent',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  },
  {
    id: '2',
    name: 'John Traveler',
    email: 'traveler@example.com',
    role: 'traveler',
    avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  },
];

export const mockPackages: TravelPackage[] = [
  {
    id: '1',
    title: 'Bali Paradise Escape',
    description: 'Experience the magic of Bali with this all-inclusive package featuring pristine beaches, ancient temples, and vibrant culture.',
    destination: 'Bali, Indonesia',
    duration: 7,
    price: 89999,
    imageUrl: 'https://images.pexels.com/photos/3225531/pexels-photo-3225531.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    inclusions: ['Hotel accommodation', 'Daily breakfast', 'Airport transfers', 'Guided tours'],
    exclusions: ['International flights', 'Travel insurance', 'Personal expenses'],
    itinerary: [
      { day: 1, title: 'Arrival in Bali', description: 'Welcome to paradise! Transfer to your hotel and enjoy a welcome dinner.' },
      { day: 2, title: 'Ubud Cultural Tour', description: 'Explore the cultural heart of Bali with visits to temples and art villages.' },
      { day: 3, title: 'Beach Day', description: 'Relax on the beautiful beaches of Kuta or Seminyak.' },
    ],
    agentId: '1',
    createdAt: '2023-05-15T09:00:00Z',
    featured: true,
  },
  {
    id: '2',
    title: 'Thai Adventure',
    description: 'Discover the wonders of Thailand from bustling Bangkok to serene Phuket beaches.',
    destination: 'Thailand',
    duration: 10,
    price: 99999,
    imageUrl: 'https://images.pexels.com/photos/1659438/pexels-photo-1659438.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    inclusions: ['4-star accommodations', 'Daily breakfast', 'Internal flights', 'City tours'],
    exclusions: ['International flights', 'Travel insurance', 'Optional activities'],
    itinerary: [
      { day: 1, title: 'Bangkok Arrival', description: 'Arrive in Bangkok and transfer to your hotel. Evening free to explore.' },
      { day: 2, title: 'Bangkok City Tour', description: 'Visit the Grand Palace, Wat Pho, and enjoy a river cruise.' },
      { day: 3, title: 'Fly to Chiang Mai', description: 'Morning flight to Chiang Mai. Afternoon temple tour.' },
    ],
    agentId: '1',
    createdAt: '2023-06-20T14:30:00Z',
  },
  {
    id: '3',
    title: 'European Capitals',
    description: 'A grand tour of the most iconic European capitals including Paris, Rome, and Amsterdam.',
    destination: 'Europe',
    duration: 14,
    price: 199999,
    imageUrl: 'https://images.pexels.com/photos/45201/kitty-cat-kitten-pet-45201.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    inclusions: ['5-star accommodations', 'Breakfast and dinner', 'First-class train tickets', 'Skip-the-line museum passes'],
    exclusions: ['International flights', 'Lunches', 'Optional activities'],
    itinerary: [
      { day: 1, title: 'Paris Arrival', description: 'Welcome to the City of Light! Check into your hotel and enjoy an evening cruise on the Seine.' },
      { day: 2, title: 'Paris Exploration', description: 'Visit the Eiffel Tower, Louvre, and Notre Dame.' },
      { day: 3, title: 'Travel to Rome', description: 'Morning train to Rome. Afternoon free to explore.' },
    ],
    agentId: '1',
    createdAt: '2023-07-05T11:15:00Z',
    featured: true,
  },
];