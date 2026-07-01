import { Router, Response } from 'express';
import { IBookingService } from '../../core/ports/inbound/IBookingService';
import { authMiddleware, AuthRequest } from '../middleware/authMiddleware';

export function createBookingController(bookingService: IBookingService): Router {
  const router = Router();

  router.post('/', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const { listingId, checkIn, checkOut, guests } = req.body;
      if (!listingId || !checkIn || !checkOut || !guests) return res.status(400).json({ error: 'Missing fields' });
      const booking = await bookingService.create({ listingId, checkIn, checkOut, guests }, req.userId!);
      res.status(201).json(booking);
    } catch (err: any) {
      res.status(err.code || 500).json({ error: err.message });
    }
  });

  router.get('/guest', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const bookings = await bookingService.getByGuest(req.userId!);
      res.json(bookings);
    } catch (err: any) {
      res.status(err.code || 500).json({ error: err.message });
    }
  });

  router.get('/host', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const bookings = await bookingService.getByHost(req.userId!);
      res.json(bookings);
    } catch (err: any) {
      res.status(err.code || 500).json({ error: err.message });
    }
  });

  router.put('/:id/cancel', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const booking = await bookingService.cancel(req.params.id, req.userId!);
      res.json(booking);
    } catch (err: any) {
      res.status(err.code || 500).json({ error: err.message });
    }
  });

  return router;
}
