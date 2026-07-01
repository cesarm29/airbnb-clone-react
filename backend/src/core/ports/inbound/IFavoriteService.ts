import { Favorite } from '../../domain/entities/Favorite';

export interface IFavoriteService {
  toggle(userId: string, listingId: string): Promise<{ favorited: boolean }>;
  getByUser(userId: string): Promise<Favorite[]>;
  isFavorited(userId: string, listingId: string): Promise<boolean>;
}
