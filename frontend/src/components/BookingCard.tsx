import { useState, useEffect } from 'react';
import { Booking, Listing } from '../types';
import { getListing } from '../api/listings';

interface BookingCardProps {
  booking: Booking;
  onCancel?: (id: string) => void;
}

const statusColors: Record<string, string> = {
  PENDING: 'bg-yellow-100 text-yellow-800',
  CONFIRMED: 'bg-green-100 text-green-800',
  CANCELED: 'bg-red-100 text-red-800',
  COMPLETED: 'bg-blue-100 text-blue-800',
};

export default function BookingCard({ booking, onCancel }: BookingCardProps) {
  const [listing, setListing] = useState<Listing | null>(null);

  useEffect(() => {
    getListing(booking.listingId).then((r) => setListing(r.data)).catch(() => {});
  }, [booking.listingId]);

  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-gray-200">
      <div className="w-24 h-24 rounded-xl overflow-hidden bg-gray-100 shrink-0">
        {listing?.images[0] ? (
          <img src={listing.images[0]} alt={listing.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">No img</div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold truncate">{listing?.title || 'Loading...'}</h3>
        <p className="text-sm text-gray-500">{new Date(booking.checkIn).toLocaleDateString()} - {new Date(booking.checkOut).toLocaleDateString()}</p>
        <p className="text-sm text-gray-500">{booking.guests} guest(s)</p>
        <p className="text-sm font-semibold">${booking.totalPrice} total</p>
      </div>
      <div className="flex flex-col items-end gap-2">
        <span className={`text-xs font-medium px-3 py-1 rounded-full ${statusColors[booking.status] || 'bg-gray-100'}`}>
          {booking.status}
        </span>
        {booking.status !== 'CANCELED' && booking.status !== 'COMPLETED' && onCancel && (
          <button onClick={() => onCancel(booking.id)} className="text-xs text-red-500 underline">
            Cancel
          </button>
        )}
      </div>
    </div>
  );
}
