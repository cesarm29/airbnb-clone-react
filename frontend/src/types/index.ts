export interface User {
  id: string;
  email: string;
  name: string;
  imageUrl: string;
  isHost: boolean;
  createdAt: string;
}

export interface AuthResult {
  user: User;
  token: string;
}

export interface Listing {
  id: string;
  hostId: string;
  title: string;
  description: string;
  location: { city: string; state: string; country: string };
  pricePerNight: number;
  images: string[];
  maxGuests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  amenities: string[];
  propertyType: string;
  latitude: number;
  longitude: number;
  createdAt: string;
}

export interface Booking {
  id: string;
  listingId: string;
  guestId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
  status: string;
  createdAt: string;
  listing?: Listing;
}

export interface Review {
  id: string;
  listingId: string;
  userId: string;
  rating: number;
  comment: string;
  createdAt: string;
  user?: { name: string; imageUrl: string };
}

export interface Favorite {
  id: string;
  userId: string;
  listingId: string;
  createdAt: string;
}
