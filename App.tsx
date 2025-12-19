
import React, { useState, useMemo } from 'react';
import { MOCK_ROOMS } from './constants';
import { HostelRoom, RoomType } from './types';
import RoomCard from './components/RoomCard';
import BookingModal from './components/BookingModal';
import AIConcierge from './components/AIConcierge';
import { Search, Filter, Globe, Calendar, Menu, User, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [selectedRoom, setSelectedRoom] = useState<HostelRoom | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [filter, setFilter] = useState<RoomType | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState<{message: string, type: 'success' | 'info'}[]>([]);

  const filteredRooms = useMemo(() => {
    return MOCK_ROOMS.filter(room => {
      const matchesFilter = filter === 'All' || room.type === filter;
      const matchesSearch = room.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           room.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [filter, searchQuery]);

  const handleBook = (room: HostelRoom) => {
    setSelectedRoom(room);
    setIsBookingOpen(true);
  };

  const handleConfirmBooking = (details: any) => {
    setIsBookingOpen(false);
    addNotification(`Booking confirmed for ${selectedRoom?.name}! Check-in: ${details.checkIn}`, 'success');
  };

  const addNotification = (message: string, type: 'success' | 'info') => {
    const id = Date.now();
    setNotifications(prev => [...prev, { message, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.message !== message));
    }, 5000);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Toast Notifications */}
      <div className="fixed top-4 right-4 z-[100] space-y-2 pointer-events-none">
        {notifications.map((n, i) => (
          <div key={i} className={`p-4 rounded-xl shadow-lg border-l-4 animate-in slide-in-from-right duration-300 pointer-events-auto ${
            n.type === 'success' ? 'bg-white border-green-500 text-green-800' : 'bg-white border-blue-500 text-blue-800'
          }`}>
            <p className="text-sm font-bold flex items-center">
              {n.type === 'success' && <Sparkles size={16} className="mr-2" />}
              {n.message}
            </p>
          </div>
        ))}
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-indigo-600 p-2 rounded-xl">
              <Globe className="text-white" size={24} />
            </div>
            <span className="text-2xl font-black text-gray-900 tracking-tight">HostelSync</span>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-sm font-semibold text-gray-900 hover:text-indigo-600 transition-colors">Explore</a>
            <a href="#" className="text-sm font-semibold text-gray-500 hover:text-indigo-600 transition-colors">Experiences</a>
            <a href="#" className="text-sm font-semibold text-gray-500 hover:text-indigo-600 transition-colors">Communal Space</a>
          </nav>

          <div className="flex items-center space-x-4">
            <button className="hidden sm:flex items-center space-x-2 text-sm font-bold text-gray-700 hover:bg-gray-100 px-4 py-2 rounded-xl transition-all">
              <User size={18} />
              <span>Sign In</span>
            </button>
            <button className="md:hidden p-2 text-gray-700">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=2000" 
          className="absolute inset-0 w-full h-full object-cover"
          alt="Hostel Hero"
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
            Book a stay, <span className="text-indigo-400">find your tribe.</span>
          </h1>
          <p className="text-lg text-gray-200 mb-10 font-medium">
            Curated dorms and private spaces designed for the modern explorer.
          </p>
          
          {/* Main Search Bar */}
          <div className="bg-white p-2 rounded-2xl shadow-2xl max-w-2xl mx-auto flex flex-col md:flex-row items-center gap-2">
            <div className="flex-grow flex items-center px-4 py-2 border-r border-gray-100 w-full">
              <Search className="text-gray-400 mr-3" size={20} />
              <input 
                type="text" 
                placeholder="Where next? Search room types..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-sm font-medium outline-none placeholder:text-gray-400 text-gray-800"
              />
            </div>
            <div className="flex items-center px-4 py-2 border-r border-gray-100 w-full md:w-auto">
              <Calendar className="text-gray-400 mr-3" size={20} />
              <span className="text-sm font-medium text-gray-600 whitespace-nowrap">Dates</span>
            </div>
            <button className="w-full md:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-8 py-3 rounded-xl transition-all shadow-lg shadow-indigo-100">
              Explore
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12 flex-grow w-full">
        {/* Filter Tabs */}
        <div className="flex items-center justify-between mb-10 overflow-x-auto pb-4 scrollbar-hide">
          <div className="flex space-x-2">
            {(['All', ...Object.values(RoomType)] as const).map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
                  filter === t 
                  ? 'bg-gray-900 text-white shadow-lg' 
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <button className="flex items-center space-x-2 text-sm font-bold text-gray-700 bg-white px-5 py-2.5 rounded-full border border-gray-200 hover:bg-gray-50 transition-all ml-4">
            <Filter size={16} />
            <span>Filters</span>
          </button>
        </div>

        {/* Results Grid */}
        {filteredRooms.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredRooms.map(room => (
              <RoomCard 
                key={room.id} 
                room={room} 
                onBook={handleBook}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
            <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">No rooms found</h3>
            <p className="text-gray-500 mt-2">Try adjusting your filters or search query.</p>
            <button 
              onClick={() => {setFilter('All'); setSearchQuery('');}}
              className="mt-6 text-indigo-600 font-bold hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
            <div className="col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <Globe className="text-indigo-600" size={28} />
                <span className="text-2xl font-black text-gray-900 tracking-tight">HostelSync</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                Empowering solo travelers and digital nomads with communal living spaces that inspire connection and exploration.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-6 uppercase text-xs tracking-widest">Platform</h4>
              <ul className="space-y-4 text-sm text-gray-500 font-medium">
                <li><a href="#" className="hover:text-indigo-600">Browse Dorms</a></li>
                <li><a href="#" className="hover:text-indigo-600">Hostel Rules</a></li>
                <li><a href="#" className="hover:text-indigo-600">Community Guide</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-6 uppercase text-xs tracking-widest">Support</h4>
              <ul className="space-y-4 text-sm text-gray-500 font-medium">
                <li><a href="#" className="hover:text-indigo-600">Help Center</a></li>
                <li><a href="#" className="hover:text-indigo-600">Cancellation Policy</a></li>
                <li><a href="#" className="hover:text-indigo-600">Safety Center</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-6 uppercase text-xs tracking-widest">Social</h4>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center hover:bg-indigo-50 hover:text-indigo-600 cursor-pointer transition-colors">
                  <Globe size={20} />
                </div>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 font-medium">
            <p>© 2024 HostelSync International. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-gray-600">Privacy</a>
              <a href="#" className="hover:text-gray-600">Terms</a>
              <a href="#" className="hover:text-gray-600">Cookies</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Components */}
      <AIConcierge />
      <BookingModal 
        room={selectedRoom}
        onClose={() => setIsBookingOpen(false)}
        onConfirm={handleConfirmBooking}
      />
      {isBookingOpen && <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40" onClick={() => setIsBookingOpen(false)}></div>}
    </div>
  );
};

export default App;
