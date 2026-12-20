import { rateLimit } from "express-rate-limit";

const createUrlLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute (60 seconds)
    limit: 50, // Limit each IP to 80 requests per windowMs (1 minute)
    keyGenerator: () => 'url-creation', // Use a fixed key for all requests
    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
    message: {
        error: {
            message: 'Too many requests from this IP, please try again after a minute.',
        },
    },
});

export default createUrlLimiter;