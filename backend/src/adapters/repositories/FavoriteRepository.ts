import { v4 as uuidv4 } from 'uuid';
import { IFavoriteRepository } from '../../core/ports/outbound/IFavoriteRepository';
import { Favorite } from '../../core/domain/entities/Favorite';
import { query } from '../DatabaseConnection';

export class FavoriteRepository implements IFavoriteRepository {
  async create(userId: string, listingId: string): Promise<Favorite> {
    const id = uuidv4();
    const result = await query(
      `INSERT INTO favorites (id, user_id, listing_id) VALUES ($1,$2,$3) RETURNING id, user_id as "userId", listing_id as "listingId", created_at as "createdAt"`,
      [id, userId, listingId]
    );
    return result.rows[0];
  }

  async delete(userId: string, listingId: string): Promise<void> {
    await query(`DELETE FROM favorites WHERE user_id = $1 AND listing_id = $2`, [userId, listingId]);
  }

  async findByUser(userId: string): Promise<Favorite[]> {
    const result = await query(
      `SELECT id, user_id as "userId", listing_id as "listingId", created_at as "createdAt" FROM favorites WHERE user_id = $1 ORDER BY created_at DESC`,
      [userId]
    );
    return result.rows;
  }

  async findByUserAndListing(userId: string, listingId: string): Promise<Favorite | null> {
    const result = await query(
      `SELECT id, user_id as "userId", listing_id as "listingId", created_at as "createdAt" FROM favorites WHERE user_id = $1 AND listing_id = $2`,
      [userId, listingId]
    );
    return result.rows[0] || null;
  }
}
