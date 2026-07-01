import { Router, Response } from 'express';
import { IAuthService } from '../../core/ports/inbound/IAuthService';
import { authMiddleware, AuthRequest } from '../middleware/authMiddleware';

export function createAuthController(authService: IAuthService): Router {
  const router = Router();

  router.post('/register', async (req: AuthRequest, res: Response) => {
    try {
      const { email, password, name } = req.body;
      if (!email || !password || !name) return res.status(400).json({ error: 'Missing fields' });
      const result = await authService.register(email, password, name);
      res.status(201).json(result);
    } catch (err: any) {
      res.status(err.code || 500).json({ error: err.message });
    }
  });

  router.post('/login', async (req: AuthRequest, res: Response) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) return res.status(400).json({ error: 'Missing fields' });
      const result = await authService.login(email, password);
      res.json(result);
    } catch (err: any) {
      res.status(err.code || 500).json({ error: err.message });
    }
  });

  router.get('/me', authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
      const user = await authService.getMe(req.userId!);
      res.json(user);
    } catch (err: any) {
      res.status(err.code || 500).json({ error: err.message });
    }
  });

  return router;
}
