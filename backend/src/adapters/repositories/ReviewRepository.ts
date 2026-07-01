import { IReviewRepository } from '../../core/ports/outbound/IReviewRepository';
import { Review } from '../../core/domain/entities/Review';
import { query } from '../DatabaseConnection';

function mapRow(row: any): Review {
  return {
    id: row.id,
    listingId: row.listing_id,
    userId: row.user_id,
    rating: row.rating,
    comment: row.comment,
    createdAt: row.created_at,
  };
}

export class ReviewRepository implements IReviewRepository {
  async create(input: any): Promise<Review> {
    const result = await query(
      `INSERT INTO reviews (id, listing_id, user_id, rating, comment, created_at) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [input.id, input.listingId, input.userId, input.rating, input.comment, input.createdAt]
    );
    return mapRow(result.rows[0]);
  }

  async findByListing(listingId: string): Promise<Review[]> {
    const result = await query(`SELECT * FROM reviews WHERE listing_id = $1 ORDER BY created_at DESC`, [listingId]);
    return result.rows.map(mapRow);
  }

  async findByUser(userId: string): Promise<Review[]> {
    const result = await query(`SELECT * FROM reviews WHERE user_id = $1 ORDER BY created_at DESC`, [userId]);
    return result.rows.map(mapRow);
  }
}
