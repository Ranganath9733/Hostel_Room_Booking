
export enum RoomType {
  MIXED_DORM = 'Mixed Dorm',
  FEMALE_DORM = 'Female Dorm',
  MALE_DORM = 'Male Dorm',
  PRIVATE_ROOM = 'Private Room',
  SUITE = 'Luxury Suite'
}

export interface Amenity {
  id: string;
  name: string;
  icon: string;
}

export interface HostelRoom {
  id: string;
  type: RoomType;
  name: string;
  description: string;
  pricePerNight: number;
  capacity: number;
  availableBeds: number;
  image: string;
  amenities: string[];
  rating: number;
}

export interface BookingRequest {
  roomId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
