import { Review, CreateReviewInput } from '../../domain/entities/Review';

export interface IReviewService {
  create(input: CreateReviewInput, userId: string): Promise<Review>;
  getByListing(listingId: string): Promise<Review[]>;
  getByUser(userId: string): Promise<Review[]>;
}
