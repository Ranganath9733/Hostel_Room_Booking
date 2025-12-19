
import { RoomType, HostelRoom } from './types';

export const MOCK_ROOMS: HostelRoom[] = [
  {
    id: '1',
    type: RoomType.MIXED_DORM,
    name: 'Social Hub 8-Bed Mixed',
    description: 'Perfect for social butterflies. Includes individual lockers, reading lights, and high-speed Wi-Fi.',
    pricePerNight: 25,
    capacity: 8,
    availableBeds: 3,
    image: 'https://images.unsplash.com/photo-1555854817-5b2260d50c47?auto=format&fit=crop&q=80&w=800',
    amenities: ['Wi-Fi', 'Locker', 'Reading Light', 'Shared Kitchen'],
    rating: 4.8
  },
  {
    id: '2',
    type: RoomType.FEMALE_DORM,
    name: 'Serene 6-Bed Female Dorm',
    description: 'A quiet, secure space for solo female travelers. Features en-suite bathroom and full-length mirrors.',
    pricePerNight: 32,
    capacity: 6,
    availableBeds: 2,
    image: 'https://images.unsplash.com/photo-1596275204102-39a3314ebbec?auto=format&fit=crop&q=80&w=800',
    amenities: ['Wi-Fi', 'En-suite Bathroom', 'Locker', 'Mirror'],
    rating: 4.9
  },
  {
    id: '3',
    type: RoomType.PRIVATE_ROOM,
    name: 'Digital Nomad Suite',
    description: 'Double bed with a dedicated workstation and ergonomic chair. Best for long-term travelers.',
    pricePerNight: 75,
    capacity: 2,
    availableBeds: 1,
    image: 'https://images.unsplash.com/photo-1505691938895-1758d7eaa511?auto=format&fit=crop&q=80&w=800',
    amenities: ['Desk', 'Ergonomic Chair', 'Smart TV', 'Private Bathroom'],
    rating: 4.7
  },
  {
    id: '4',
    type: RoomType.SUITE,
    name: 'Penthouse Loft',
    description: 'Top floor luxury with city views. Includes a private balcony and premium coffee machine.',
    pricePerNight: 120,
    capacity: 2,
    availableBeds: 1,
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800',
    amenities: ['Balcony', 'Nespresso', 'City View', 'AC'],
    rating: 5.0
  },
  {
    id: '5',
    type: RoomType.MALE_DORM,
    name: 'Adventure 10-Bed Male Dorm',
    description: 'Sturdy bunks, extra-large lockers for gear, and proximity to the communal bar.',
    pricePerNight: 20,
    capacity: 10,
    availableBeds: 5,
    image: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&q=80&w=800',
    amenities: ['Wi-Fi', 'Large Lockers', 'Bar Access'],
    rating: 4.5
  }
];
