import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchListings } from '../api/listings';
import { Listing } from '../types';
import ListingCard from '../components/ListingCard';

const propertyTypes = ['APARTMENT', 'HOUSE', 'CONDO', 'VILLA', 'CABIN', 'TREEHOUSE', 'BOAT'];

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [propertyType, setPropertyType] = useState('');

  const fetchListings = () => {
    setLoading(true);
    const params: Record<string, any> = {};
    const city = searchParams.get('city');
    const checkIn = searchParams.get('checkIn');
    const checkOut = searchParams.get('checkOut');
    const guests = searchParams.get('guests');
    if (city) params.city = city;
    if (checkIn) params.checkIn = checkIn;
    if (checkOut) params.checkOut = checkOut;
    if (guests) params.guests = guests;
    if (minPrice) params.minPrice = minPrice;
    if (maxPrice) params.maxPrice = maxPrice;
    if (propertyType) params.propertyType = propertyType;

    searchListings(params).then((r) => setListings(r.data)).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchListings();
  }, [searchParams]);

  const handleFilter = () => fetchListings();

  return (
    <div className="flex gap-8">
      <aside className="hidden lg:block w-72 shrink-0">
        <div className="sticky top-28 space-y-6">
          <h3 className="font-semibold text-lg">Filters</h3>

          <div>
            <label className="block text-sm font-medium mb-2">Price range</label>
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm outline-none focus:border-airbnb"
              />
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm outline-none focus:border-airbnb"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Property type</label>
            <select
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm outline-none focus:border-airbnb"
            >
              <option value="">All types</option>
              {propertyTypes.map((pt) => (
                <option key={pt} value={pt}>{pt.charAt(0) + pt.slice(1).toLowerCase()}</option>
              ))}
            </select>
          </div>

          <button
            onClick={handleFilter}
            className="w-full bg-airbnb hover:bg-airbnb-dark text-white font-semibold py-2 rounded-xl transition-colors text-sm"
          >
            Apply filters
          </button>
        </div>
      </aside>

      <div className="flex-1">
        <h2 className="text-lg font-semibold mb-4">
          {listings.length} {listings.length === 1 ? 'place' : 'places'} found
        </h2>
        {loading ? (
          <div className="text-center py-20 text-gray-500">Loading...</div>
        ) : listings.length === 0 ? (
          <div className="text-center py-20 text-gray-500">No listings found. Try different filters.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {listings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
