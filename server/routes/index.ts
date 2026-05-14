import { Router } from 'express';
import authRoutes from './authRoutes';
import alertRoutes from './alertRoutes';
import sosRoutes from './sosRoutes';
import weatherRoutes from './weatherRoutes';
import shelterRoutes from './shelterRoutes';
import aiRoutes from './aiRoutes';
import notificationRoutes from './notificationRoutes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/alerts', alertRoutes);
router.use('/sos', sosRoutes);
router.use('/weather', weatherRoutes);
router.use('/shelters', shelterRoutes);
router.use('/ai', aiRoutes);
router.use('/notifications', notificationRoutes);

export default router;
