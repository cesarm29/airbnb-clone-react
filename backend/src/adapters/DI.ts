import { AuthService } from '../core/services/AuthService';
import { ListingService } from '../core/services/ListingService';
import { BookingService } from '../core/services/BookingService';
import { ReviewService } from '../core/services/ReviewService';
import { FavoriteService } from '../core/services/FavoriteService';
import { UserRepository } from './repositories/UserRepository';
import { ListingRepository } from './repositories/ListingRepository';
import { BookingRepository } from './repositories/BookingRepository';
import { ReviewRepository } from './repositories/ReviewRepository';
import { FavoriteRepository } from './repositories/FavoriteRepository';

const userRepo = new UserRepository();
const listingRepo = new ListingRepository();
const bookingRepo = new BookingRepository();
const reviewRepo = new ReviewRepository();
const favoriteRepo = new FavoriteRepository();

export const authService = new AuthService(userRepo);
export const listingService = new ListingService(listingRepo);
export const bookingService = new BookingService(bookingRepo, listingRepo);
export const reviewService = new ReviewService(reviewRepo);
export const favoriteService = new FavoriteService(favoriteRepo);
