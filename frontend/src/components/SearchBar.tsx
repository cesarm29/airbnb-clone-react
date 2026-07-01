import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function SearchBar() {
  const [city, setCity] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('');
  const navigate = useNavigate();

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (city) params.set('city', city);
    if (checkIn) params.set('checkIn', checkIn);
    if (checkOut) params.set('checkOut', checkOut);
    if (guests) params.set('guests', guests);
    navigate(`/search?${params.toString()}`);
  };

  return (
    <div className="flex items-center bg-white rounded-full shadow-md border border-gray-200 divide-x divide-gray-200">
      <div className="px-6 py-3">
        <label className="block text-xs font-semibold text-gray-800">Where</label>
        <input
          type="text"
          placeholder="Search destinations"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="text-sm text-gray-600 outline-none bg-transparent w-32"
        />
      </div>
      <div className="px-6 py-3">
        <label className="block text-xs font-semibold text-gray-800">Check in</label>
        <input
          type="date"
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
          className="text-sm text-gray-600 outline-none bg-transparent w-28"
        />
      </div>
      <div className="px-6 py-3">
        <label className="block text-xs font-semibold text-gray-800">Check out</label>
        <input
          type="date"
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
          className="text-sm text-gray-600 outline-none bg-transparent w-28"
        />
      </div>
      <div className="px-6 py-3">
        <label className="block text-xs font-semibold text-gray-800">Who</label>
        <input
          type="number"
          placeholder="Guests"
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          className="text-sm text-gray-600 outline-none bg-transparent w-16"
          min="1"
        />
      </div>
      <button
        onClick={handleSearch}
        className="bg-airbnb hover:bg-airbnb-dark text-white p-3 rounded-full m-1 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
          <path fillRule="evenodd" d="M10.5 3.75a6.75 6.75 0 100 13.5 6.75 6.75 0 000-13.5zM2.25 10.5a8.25 8.25 0 1114.59 5.28l4.69 4.69a.75.75 0 11-1.06 1.06l-4.69-4.69A8.25 8.25 0 012.25 10.5z" clipRule="evenodd" />
        </svg>
      </button>
    </div>
  );
}
