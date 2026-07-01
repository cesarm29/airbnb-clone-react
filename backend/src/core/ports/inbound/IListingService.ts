import { Listing, CreateListingInput } from '../../domain/entities/Listing';
import { PropertyType } from '../../domain/value-objects/PropertyType';

export interface ListingSearchFilters {
  location?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  minPrice?: number;
  maxPrice?: number;
  propertyType?: PropertyType;
}

export interface IListingService {
  create(input: CreateListingInput): Promise<Listing>;
  getById(id: string): Promise<Listing>;
  getByHost(hostId: string): Promise<Listing[]>;
  search(filters: ListingSearchFilters): Promise<Listing[]>;
  update(id: string, input: Partial<CreateListingInput>): Promise<Listing>;
  delete(id: string, hostId: string): Promise<void>;
}
