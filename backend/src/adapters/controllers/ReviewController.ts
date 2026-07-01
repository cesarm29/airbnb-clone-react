import { Router, Response } from 'express';
import { IReviewService } from '../../core/ports/inbound/IReviewService';
import { authMiddleware, AuthRequest } from '../middleware/authMiddleware';

export function createReviewController(reviewService: IReviewService): Router {
  const router = Router();

  router.post('/', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const { listingId, rating, comment } = req.body;
      if (!listingId || !rating || !comment) return res.status(400).json({ error: 'Missing fields' });
      const review = await reviewService.create({ listingId, rating, comment }, req.userId!);
      res.status(201).json(review);
    } catch (err: any) {
      res.status(err.code || 500).json({ error: err.message });
    }
  });

  router.get('/:listingId', async (req: AuthRequest, res: Response) => {
    try {
      const reviews = await reviewService.getByListing(req.params.listingId);
      res.json(reviews);
    } catch (err: any) {
      res.status(err.code || 500).json({ error: err.message });
    }
  });

  return router;
}
