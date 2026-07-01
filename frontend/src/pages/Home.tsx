import { useState, useEffect } from 'react';
import { searchListings } from '../api/listings';
import { Listing } from '../types';
import ListingCard from '../components/ListingCard';

const categories = [
  { name: 'Amazing pools', icon: '🏊' },
  { name: 'Beachfront', icon: '🏖️' },
  { name: 'Cabins', icon: '🏡' },
  { name: 'Tiny homes', icon: '🏠' },
  { name: 'Trending', icon: '🔥' },
  { name: 'Treehouses', icon: '🌳' },
  { name: 'Boats', icon: '⛵' },
  { name: 'Villas', icon: '🏰' },
];

export default function Home() {
  const [listings, setListings] = useState<Listing[]>([]);

  useEffect(() => {
    searchListings({}).then((r) => setListings(r.data)).catch(() => {});
  }, []);

  return (
    <div>
      <div className="relative bg-gradient-to-r from-airbnb-light to-pink-50 rounded-3xl p-8 md:p-16 mb-10 overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
            Your next adventure <br /> awaits
          </h1>
          <p className="text-gray-600 mb-6 max-w-md">
            Discover unique places to stay and experiences around the world.
          </p>
          <a
            href="/search"
            className="inline-block bg-airbnb hover:bg-airbnb-dark text-white font-semibold px-8 py-3 rounded-full transition-colors"
          >
            Explore nearby
          </a>
        </div>
        <div className="absolute -right-10 -bottom-10 text-9xl opacity-20">✈️</div>
      </div>

      <section className="mb-10">
        <div className="flex items-center gap-6 overflow-x-auto scrollbar-hide pb-2">
          {categories.map((cat) => (
            <button
              key={cat.name}
              className="flex flex-col items-center gap-2 shrink-0 hover:opacity-80 transition-opacity"
            >
              <span className="text-3xl">{cat.icon}</span>
              <span className="text-xs font-medium text-gray-600 whitespace-nowrap">{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-6">Live anywhere</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {listings.slice(0, 8).map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </section>
    </div>
  );
}
