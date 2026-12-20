import type { Request, Response } from 'express';
import * as urlService from '../services/url.service.js';
import { publicBaseUrl } from '../config/env.js';

interface CreateUrlBody {
    originalUrl: string
}

export async function createUrl(
    req: Request<Record<string, string>, unknown, CreateUrlBody>, 
    res: Response
): Promise<void> {
  const { originalUrl } = req.body;

  const url = await urlService.createShortUrl(originalUrl);

  res.status(201).json({
    originalUrl: url.originalUrl,
    shortCode: url.shortCode,
    shortUrl: new URL(`/${url.shortCode}`, publicBaseUrl).href
  });
}
