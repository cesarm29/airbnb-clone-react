import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from '../types';

export default function Profile() {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch {}
    }
  }, []);

  if (!user) return <div className="text-center py-20 text-gray-500">Not logged in</div>;

  return (
    <div className="max-w-md mx-auto">
      <div className="text-center mb-8">
        <div className="w-24 h-24 rounded-full bg-gray-200 mx-auto flex items-center justify-center text-3xl font-bold text-gray-500 mb-4">
          {user.name[0]}
        </div>
        <h1 className="text-2xl font-bold">{user.name}</h1>
        <p className="text-gray-500">{user.email}</p>
        <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium ${user.isHost ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
          {user.isHost ? 'Host' : 'Guest'}
        </span>
      </div>

      <div className="space-y-3">
        <button
          onClick={() => navigate('/my-bookings')}
          className="w-full text-left px-4 py-3 rounded-xl border border-gray-200 hover:border-gray-300 transition-colors font-medium"
        >
          My Bookings
        </button>
        <button
          onClick={() => navigate('/my-listings')}
          className="w-full text-left px-4 py-3 rounded-xl border border-gray-200 hover:border-gray-300 transition-colors font-medium"
        >
          My Listings
        </button>
      </div>
    </div>
  );
}
