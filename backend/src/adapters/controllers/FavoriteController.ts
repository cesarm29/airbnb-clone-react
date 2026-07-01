import { Router, Response } from 'express';
import { IFavoriteService } from '../../core/ports/inbound/IFavoriteService';
import { authMiddleware, AuthRequest } from '../middleware/authMiddleware';

export function createFavoriteController(favoriteService: IFavoriteService): Router {
  const router = Router();

  router.post('/toggle', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const { listingId } = req.body;
      if (!listingId) return res.status(400).json({ error: 'Missing listingId' });
      const result = await favoriteService.toggle(req.userId!, listingId);
      res.json(result);
    } catch (err: any) {
      res.status(err.code || 500).json({ error: err.message });
    }
  });

  router.get('/', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const favorites = await favoriteService.getByUser(req.userId!);
      res.json(favorites);
    } catch (err: any) {
      res.status(err.code || 500).json({ error: err.message });
    }
  });

  router.get('/check/:listingId', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const favorited = await favoriteService.isFavorited(req.userId!, req.params.listingId);
      res.json({ favorited });
    } catch (err: any) {
      res.status(err.code || 500).json({ error: err.message });
    }
  });

  return router;
}
