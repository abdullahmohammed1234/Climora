import { Router } from 'express';
import { register, login, getProfile } from '../controllers/AuthController';
import { authenticateJWT } from '../middleware/auth';
import { authLimiter } from '../middleware/rateLimiter';

const router = Router();

router.post('/register', authLimiter, register);
router.post('/login', authLimiter, login);
router.get('/me', authenticateJWT, getProfile);

export default router;
