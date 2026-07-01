export interface Review {
  id: string;
  listingId: string;
  userId: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export type CreateReviewInput = Omit<Review, 'id' | 'createdAt'>;
