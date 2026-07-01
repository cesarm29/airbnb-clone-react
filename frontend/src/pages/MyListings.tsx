import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getHostListings, deleteListing } from '../api/listings';
import { Listing } from '../types';

export default function MyListings() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchListings = async () => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (!user.id) return;
    try {
      const res = await getHostListings(user.id);
      setListings(res.data);
    } catch {}
    setLoading(false);
  };

  useEffect(() => { fetchListings(); }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this listing?')) return;
    try {
      await deleteListing(id);
      setListings((prev) => prev.filter((l) => l.id !== id));
    } catch {}
  };

  if (loading) return <div className="text-center py-20 text-gray-500">Loading...</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">My Listings</h1>
        <Link to="/create-listing" className="bg-airbnb hover:bg-airbnb-dark text-white font-semibold px-6 py-2 rounded-xl text-sm transition-colors">
          + New Listing
        </Link>
      </div>
      {listings.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          <p className="mb-4">You haven't created any listings yet.</p>
          <Link to="/create-listing" className="text-airbnb underline">Create your first listing</Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {listings.map((listing) => (
            <div key={listing.id} className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-gray-200">
              <div className="w-24 h-24 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                {listing.images[0] ? (
                  <img src={listing.images[0]} alt={listing.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">No img</div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold truncate">{listing.title}</h3>
                <p className="text-sm text-gray-500">{listing.location.city}, {listing.location.country}</p>
                <p className="text-sm font-semibold">${listing.pricePerNight} / night</p>
              </div>
              <div className="flex gap-2">
                <Link to={`/listings/${listing.id}`} className="text-sm text-airbnb underline">View</Link>
                <button onClick={() => handleDelete(listing.id)} className="text-sm text-red-500 underline">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
