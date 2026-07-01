import { Listing, CreateListingInput } from '../../domain/entities/Listing';
import { ListingSearchFilters } from '../inbound/IListingService';

export interface IListingRepository {
  create(input: CreateListingInput): Promise<Listing>;
  findById(id: string): Promise<Listing | null>;
  findByHost(hostId: string): Promise<Listing[]>;
  search(filters: ListingSearchFilters): Promise<Listing[]>;
  update(id: string, data: Partial<CreateListingInput>): Promise<Listing>;
  delete(id: string): Promise<void>;
}
