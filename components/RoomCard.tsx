
import React from 'react';
import { HostelRoom } from '../types';
import { Star, Users, Wifi, Shield, Coffee, MapPin } from 'lucide-react';

interface RoomCardProps {
  room: HostelRoom;
  onBook: (room: HostelRoom) => void;
}

const RoomCard: React.FC<RoomCardProps> = ({ room, onBook }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden border border-gray-100 flex flex-col h-full">
      <div className="relative h-48 sm:h-56">
        <img 
          src={room.image} 
          alt={room.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-800">
          {room.type}
        </div>
        <div className="absolute top-4 right-4 bg-indigo-600 px-3 py-1 rounded-full text-xs font-bold text-white">
          ${room.pricePerNight}<span className="font-normal">/night</span>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-900 leading-tight">{room.name}</h3>
          <div className="flex items-center text-amber-500">
            <Star size={14} className="fill-current" />
            <span className="ml-1 text-sm font-bold">{room.rating}</span>
          </div>
        </div>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {room.description}
        </p>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="flex items-center text-gray-500 text-xs">
            <Users size={14} className="mr-2" />
            <span>{room.availableBeds} beds left</span>
          </div>
          <div className="flex items-center text-gray-500 text-xs">
            <Shield size={14} className="mr-2" />
            <span>Secure Access</span>
          </div>
          {room.amenities.slice(0, 2).map((amenity, idx) => (
            <div key={idx} className="flex items-center text-gray-500 text-xs">
              {amenity.toLowerCase().includes('wi-fi') ? <Wifi size={14} className="mr-2" /> : <Coffee size={14} className="mr-2" />}
              <span>{amenity}</span>
            </div>
          ))}
        </div>

        <button 
          onClick={() => onBook(room)}
          className="mt-auto w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3 rounded-xl transition-colors duration-200"
        >
          Book This Room
        </button>
      </div>
    </div>
  );
};

export default RoomCard;
