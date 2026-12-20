import { Router } from 'express';
import createUrlLimiter from '../config/rateLimiter.js';
import { createUrl } from '../controllers/url.controller.js';
import { validateCreateUrl } from '../middleware/validCreateUrl.js';

const router = Router();

router.post('/', createUrlLimiter, validateCreateUrl, createUrl);

export default router;