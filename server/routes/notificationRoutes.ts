import { Router } from 'express';
import { NotificationController } from '../controllers/NotificationController.js';
import { authenticateJWT } from '../middleware/auth.js';
import { isAdmin } from '../middleware/isAdmin.js';

const router = Router();

router.get('/public-key', NotificationController.getPublicKey);
router.post('/subscribe', authenticateJWT, NotificationController.subscribe);
router.post('/send', authenticateJWT, isAdmin, NotificationController.sendNotification);

export default router;
