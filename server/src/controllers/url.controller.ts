import type { Request, Response } from 'express';
import { createShortUrl } from '../services/url.service.js';
import { isValidUrl } from '../utils/validateUrl.js';

const configuredBaseUrl = process.env.PUBLIC_BASE_URL;

if (configuredBaseUrl && process.env.NODE_ENV !== 'production') {
    throw new Error ('PUBLIC_BASE_URL is required in production environment');
}

const publicBaseUrl = new URL(
    configuredBaseUrl ?? 'http://localhost:3000'
);

export const createUrl = async (req: Request, res: Response): Promise<void> => {
    const originalUrl: unknown = req.body?.originalUrl;

    /** Validation of the URL */
    if (!isValidUrl(originalUrl)) {
        res.status(400).json({
            error: {
                message: 'Invalid URL format. Please provide a valid HTTP or HTTPS URL.', 
            },
        });
        return;
    }

    const url = await createShortUrl(originalUrl);

    const shortUrl = new URL(`/${url.shortCode}`, publicBaseUrl).href;
    
    res.status(201).json({
        originalUrl: url.originalUrl,
        shortCode: url.shortCode,
        shortUrl
    });

}
