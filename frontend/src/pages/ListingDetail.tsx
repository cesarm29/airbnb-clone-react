import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getListing } from '../api/listings';
import { getListingReviews } from '../api/reviews';
import { createBooking } from '../api/bookings';
import { Listing, Review } from '../types';
import ReviewCard from '../components/ReviewCard';
import Alert from '../components/Alert';

export default function ListingDetail() {
  const { id } = useParams<{ id: string }>();
  const [listing, setListing] = useState<Listing | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    if (!id) return;
    getListing(id).then((r) => setListing(r.data)).catch(() => {});
    getListingReviews(id).then((r) => setReviews(r.data)).catch(() => {});
  }, [id]);

  if (!listing) return <div className="text-center py-20 text-gray-500">Loading...</div>;

  const nights = checkIn && checkOut ? Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / 86400000) : 0;
  const total = nights * listing.pricePerNight;

  const handleReserve = async () => {
    if (!checkIn || !checkOut) { setError('Select check-in and check-out dates'); return; }
    try {
      await createBooking({ listingId: listing.id, checkIn, checkOut, guests });
      setSuccess('Booking confirmed!');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Booking failed');
    }
  };

  return (
    <div>
      <Alert message={error} type="error" onClose={() => setError('')} />
      <Alert message={success} type="success" onClose={() => setSuccess('')} />

      <div className="relative rounded-2xl overflow-hidden h-[400px] md:h-[500px] mb-6">
        {listing.images.length > 0 ? (
          <img src={listing.images[currentImage]} alt={listing.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">No images</div>
        )}
        {listing.images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {listing.images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentImage(i)}
                className={`w-2 h-2 rounded-full ${i === currentImage ? 'bg-white' : 'bg-white/50'}`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h1 className="text-2xl font-bold">{listing.title}</h1>
          <p className="text-gray-500 text-sm mt-1">{listing.location.city}, {listing.location.state}, {listing.location.country}</p>

          <div className="flex items-center gap-4 mt-4 text-sm border-t border-b border-gray-200 py-4">
            <span>{listing.maxGuests} guests</span>
            <span>&middot;</span>
            <span>{listing.bedrooms} bedrooms</span>
            <span>&middot;</span>
            <span>{listing.beds} beds</span>
            <span>&middot;</span>
            <span>{listing.bathrooms} bathrooms</span>
          </div>

          <div className="mt-6">
            <h2 className="font-semibold text-lg mb-3">What this place offers</h2>
            <div className="grid grid-cols-2 gap-3">
              {listing.amenities.map((amenity) => (
                <div key={amenity} className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="text-airbnb">&#10003;</span>
                  {amenity}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <h2 className="font-semibold text-lg mb-3">Description</h2>
            <p className="text-sm text-gray-600 leading-relaxed">{listing.description}</p>
          </div>

          <div className="mt-8">
            <h2 className="font-semibold text-lg mb-4">
              {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
            </h2>
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
            {reviews.length === 0 && <p className="text-sm text-gray-500">No reviews yet.</p>}
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-28 bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xl font-bold">${listing.pricePerNight}</span>
              <span className="text-sm text-gray-500">night</span>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Check-in</label>
                <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm outline-none focus:border-airbnb" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Check-out</label>
                <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm outline-none focus:border-airbnb" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Guests</label>
                <input type="number" min="1" max={listing.maxGuests} value={guests}
                  onChange={(e) => setGuests(parseInt(e.target.value) || 1)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm outline-none focus:border-airbnb" />
              </div>
            </div>

            <button
              onClick={handleReserve}
              className="w-full bg-airbnb hover:bg-airbnb-dark text-white font-semibold py-3 rounded-xl mt-4 transition-colors"
            >
              Reserve
            </button>

            {nights > 0 && (
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>${listing.pricePerNight} x {nights} nights</span>
                  <span>${total}</span>
                </div>
                <div className="flex justify-between font-semibold border-t pt-2">
                  <span>Total</span>
                  <span>${total}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
