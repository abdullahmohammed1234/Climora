import { Router } from 'express';
import { createSOS, getSOSRequests, updateSOSStatus } from '../controllers/SOSController';
import { authenticateJWT } from '../middleware/auth';

const router = Router();

router.post('/', authenticateJWT, createSOS);
router.get('/', authenticateJWT, getSOSRequests);
router.patch('/:id/status', authenticateJWT, updateSOSStatus);

export default router;
