import { Router } from 'express';
import { getWeatherData, getAIPredictions } from '../controllers/WeatherController';
import { apiLimiter } from '../middleware/rateLimiter';

const router = Router();

router.get('/current', apiLimiter, getWeatherData);
router.get('/predictions', apiLimiter, getAIPredictions);

export default router;
