import { IListingService, ListingSearchFilters } from '../ports/inbound/IListingService';
import { IListingRepository } from '../ports/outbound/IListingRepository';
import { Listing, CreateListingInput } from '../domain/entities/Listing';
import { AppException } from '../domain/exceptions/AppException';

export class ListingService implements IListingService {
  constructor(private listingRepo: IListingRepository) {}

  async create(input: CreateListingInput): Promise<Listing> {
    return this.listingRepo.create(input);
  }

  async getById(id: string): Promise<Listing> {
    const listing = await this.listingRepo.findById(id);
    if (!listing) throw new AppException(404, 'Listing not found');
    return listing;
  }

  async getByHost(hostId: string): Promise<Listing[]> {
    return this.listingRepo.findByHost(hostId);
  }

  async search(filters: ListingSearchFilters): Promise<Listing[]> {
    return this.listingRepo.search(filters);
  }

  async update(id: string, input: Partial<CreateListingInput>, userId?: string): Promise<Listing> {
    const listing = await this.listingRepo.findById(id);
    if (!listing) throw new AppException(404, 'Listing not found');
    if (userId && listing.hostId !== userId) throw new AppException(403, 'Not authorized');
    return this.listingRepo.update(id, input);
  }

  async delete(id: string, userId?: string): Promise<void> {
    const listing = await this.listingRepo.findById(id);
    if (!listing) throw new AppException(404, 'Listing not found');
    if (userId && listing.hostId !== userId) throw new AppException(403, 'Not authorized');
    return this.listingRepo.delete(id);
  }
}
