import { Router, Response } from 'express';
import { IListingService } from '../../core/ports/inbound/IListingService';
import { authMiddleware, optionalAuth, AuthRequest } from '../middleware/authMiddleware';

export function createListingController(listingService: IListingService): Router {
  const router = Router();

  router.post('/', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const listing = await listingService.create({ ...req.body, hostId: req.userId! });
      res.status(201).json(listing);
    } catch (err: any) {
      res.status(err.code || 500).json({ error: err.message });
    }
  });

  router.get('/search', optionalAuth, async (req: AuthRequest, res: Response) => {
    try {
      const { city, checkIn, checkOut, guests, minPrice, maxPrice, propertyType } = req.query;
      const listings = await listingService.search({
        location: city as string,
        checkIn: checkIn as string,
        checkOut: checkOut as string,
        guests: guests ? parseInt(guests as string) : undefined,
        minPrice: minPrice ? parseFloat(minPrice as string) : undefined,
        maxPrice: maxPrice ? parseFloat(maxPrice as string) : undefined,
        propertyType: propertyType as any,
      });
      res.json(listings);
    } catch (err: any) {
      res.status(err.code || 500).json({ error: err.message });
    }
  });

  router.get('/host/:hostId', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const listings = await listingService.getByHost(req.params.hostId);
      res.json(listings);
    } catch (err: any) {
      res.status(err.code || 500).json({ error: err.message });
    }
  });

  router.get('/:id', optionalAuth, async (req: AuthRequest, res: Response) => {
    try {
      const listing = await listingService.getById(req.params.id);
      res.json(listing);
    } catch (err: any) {
      res.status(err.code || 500).json({ error: err.message });
    }
  });

  router.put('/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const listing = await listingService.update(req.params.id, req.body, req.userId!);
      res.json(listing);
    } catch (err: any) {
      res.status(err.code || 500).json({ error: err.message });
    }
  });

  router.delete('/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      await listingService.delete(req.params.id, req.userId!);
      res.status(204).send();
    } catch (err: any) {
      res.status(err.code || 500).json({ error: err.message });
    }
  });

  return router;
}
