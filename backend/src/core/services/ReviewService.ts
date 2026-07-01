import { v4 as uuidv4 } from 'uuid';
import { IReviewService } from '../ports/inbound/IReviewService';
import { IReviewRepository } from '../ports/outbound/IReviewRepository';
import { Review, CreateReviewInput } from '../domain/entities/Review';
import { AppException } from '../domain/exceptions/AppException';

export class ReviewService implements IReviewService {
  constructor(private reviewRepo: IReviewRepository) {}

  async create(input: CreateReviewInput, userId: string): Promise<Review> {
    if (input.rating < 1 || input.rating > 5) throw new AppException(400, 'Rating must be between 1 and 5');
    return this.reviewRepo.create({
      ...input,
      userId,
      id: uuidv4(),
      createdAt: new Date().toISOString(),
    });
  }

  async getByListing(listingId: string): Promise<Review[]> {
    return this.reviewRepo.findByListing(listingId);
  }

  async getByUser(userId: string): Promise<Review[]> {
    return this.reviewRepo.findByUser(userId);
  }
}
