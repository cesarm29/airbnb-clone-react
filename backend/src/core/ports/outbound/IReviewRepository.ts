import { Review, CreateReviewInput } from '../../domain/entities/Review';

export interface IReviewRepository {
  create(input: CreateReviewInput & { id: string; createdAt: string }): Promise<Review>;
  findByListing(listingId: string): Promise<Review[]>;
  findByUser(userId: string): Promise<Review[]>;
}
