import { Router } from 'express';
import users from './users';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'alumni-connect-backend' });
});

export default router;

router.use('/users', users);
