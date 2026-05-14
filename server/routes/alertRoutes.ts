import { Router } from 'express';
import { getAlerts, createAlert, verifyAlert } from '../controllers/AlertController';
import { authenticateJWT } from '../middleware/auth';
import { isAdmin } from '../middleware/isAdmin';
import { apiLimiter } from '../middleware/rateLimiter';

const router = Router();

router.get('/', apiLimiter, getAlerts);
router.post('/', authenticateJWT, createAlert);
router.patch('/:id/verify', authenticateJWT, isAdmin, verifyAlert);

export default router;
