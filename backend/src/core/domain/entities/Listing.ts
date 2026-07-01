import { PropertyType } from '../value-objects/PropertyType';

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
  propertyType: PropertyType;
  latitude: number;
  longitude: number;
  createdAt: string;
}

export type CreateListingInput = Omit<Listing, 'id' | 'createdAt'>;
