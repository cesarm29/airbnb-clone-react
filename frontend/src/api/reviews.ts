import api from './client';
import { Review } from '../types';

export const createReview = (data: { listingId: string; rating: number; comment: string }) =>
  api.post<Review>('/reviews', data);

export const getListingReviews = (listingId: string) =>
  api.get<Review[]>(`/reviews/${listingId}`);
