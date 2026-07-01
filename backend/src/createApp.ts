import express from 'express';
import cors from 'cors';
import { authService, listingService, bookingService, reviewService, favoriteService } from './adapters/DI';
import { createAuthController } from './adapters/controllers/AuthController';
import { createListingController } from './adapters/controllers/ListingController';
import { createBookingController } from './adapters/controllers/BookingController';
import { createReviewController } from './adapters/controllers/ReviewController';
import { createFavoriteController } from './adapters/controllers/FavoriteController';

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use('/api/auth', createAuthController(authService));
  app.use('/api/listings', createListingController(listingService));
  app.use('/api/bookings', createBookingController(bookingService));
  app.use('/api/reviews', createReviewController(reviewService));
  app.use('/api/favorites', createFavoriteController(favoriteService));

  app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

  return app;
}
