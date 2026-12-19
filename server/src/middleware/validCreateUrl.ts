import type {
  Request,
  Response,
  NextFunction
} from 'express';

import { isValidUrl } from '../validators/url.validator.js';
import { ValidationError } from '../errors/ValidationError.js';

export function validateCreateUrl(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const originalUrl = req.body?.originalUrl;

  if (!isValidUrl(originalUrl)) {
    return next(
      new ValidationError(
        'A valid HTTP or HTTPS URL of at most 2048 characters is required'
      )
    );
  }

  next();
}