import { Router } from 'express';
import { getShelters, createShelter, updateShelterCapacity } from '../controllers/ShelterController';
import { authenticateJWT } from '../middleware/auth';
import { isAdmin } from '../middleware/isAdmin';

const router = Router();

router.get('/', getShelters);
router.post('/', authenticateJWT, isAdmin, createShelter);
router.patch('/:id/capacity', authenticateJWT, updateShelterCapacity);

export default router;
