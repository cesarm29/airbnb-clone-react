import { IFavoriteService } from '../ports/inbound/IFavoriteService';
import { IFavoriteRepository } from '../ports/outbound/IFavoriteRepository';
import { Favorite } from '../domain/entities/Favorite';

export class FavoriteService implements IFavoriteService {
  constructor(private favRepo: IFavoriteRepository) {}

  async toggle(userId: string, listingId: string): Promise<{ favorited: boolean }> {
    const existing = await this.favRepo.findByUserAndListing(userId, listingId);
    if (existing) {
      await this.favRepo.delete(userId, listingId);
      return { favorited: false };
    }
    await this.favRepo.create(userId, listingId);
    return { favorited: true };
  }

  async getByUser(userId: string): Promise<Favorite[]> {
    return this.favRepo.findByUser(userId);
  }

  async isFavorited(userId: string, listingId: string): Promise<boolean> {
    const fav = await this.favRepo.findByUserAndListing(userId, listingId);
    return fav !== null;
  }
}
