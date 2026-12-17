import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { createUrl } from '../controllers/url.controller.js';

const router = Router();

const createUrlLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute (60 seconds)
    max: 80, // Limit each IP to 80 requests per windowMs (1 minute)
    keyGenerator: () => 'url-creation', // Use a fixed key for all requests
    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
    message: {
        error: {
            message: 'Too many requests from this IP, please try again after a minute.',
        },
    },
});

router.post('/', createUrlLimiter, createUrl);

export default router;