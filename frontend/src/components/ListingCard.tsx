import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Listing } from '../types';
import { checkFavorite, toggleFavorite } from '../api/favorites';

interface ListingCardProps {
  listing: Listing;
}

export default function ListingCard({ listing }: ListingCardProps) {
  const [favorited, setFavorited] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      checkFavorite(listing.id).then((r) => setFavorited(r.data.favorited)).catch(() => {});
    }
  }, [listing.id]);

  const handleToggleFav = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      const res = await toggleFavorite(listing.id);
      setFavorited(res.data.favorited);
    } catch {}
  };

  return (
    <Link to={`/listings/${listing.id}`} className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-2xl aspect-square bg-gray-100">
        {listing.images[0] ? (
          <img src={listing.images[0]} alt={listing.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">No image</div>
        )}
        <button
          onClick={handleToggleFav}
          className="absolute top-3 right-3 p-1.5 rounded-full bg-white/70 hover:bg-white transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={favorited ? '#FF385C' : 'none'} stroke={favorited ? '#FF385C' : '#717171'} strokeWidth="2" className="w-5 h-5">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </button>
      </div>
      <div className="mt-2">
        <div className="flex justify-between items-start">
          <p className="font-semibold text-sm truncate">{listing.location.city}, {listing.location.country}</p>
          <div className="flex items-center gap-1 text-sm shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3">
              <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
            </svg>
            <span>5.0</span>
          </div>
        </div>
        <p className="text-sm text-gray-500 truncate">{listing.title}</p>
        <p className="text-sm text-gray-500">{listing.bedrooms} bedrooms</p>
        <p className="text-sm font-semibold mt-1">${listing.pricePerNight} <span className="font-normal text-gray-500">night</span></p>
      </div>
    </Link>
  );
}
