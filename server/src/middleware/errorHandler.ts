import type {
  Request,
  Response,
  NextFunction
} from 'express';

import { ValidationError } from '../errors/ValidationError.js';
import { ServiceUnavailableError } from '../errors/ServiceUnavailableError.js';
import { NotFoundError } from '../errors/NotFoundError.js';
import { ConflictError } from '../errors/ConflictError.js';

export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  if (res.headersSent) {
    return next(err);
  }

  let statusCode = 500;
  let message = 'Database Operation fails';
  let name = 'Internal Server Error';

  if (err instanceof ValidationError) {
    statusCode = 400;
    message = err.message;
    name = err.name

  } 
  if (err instanceof NotFoundError) {
    statusCode = 404;
    message = err.message;
    name = err.name
  }
  if (err instanceof ServiceUnavailableError) {
    statusCode = 503;
    message = err.message;
    name = err.name
  }

  if (err instanceof ConflictError) {
    statusCode = 409;
    message = err.message;
    name = err.name
  }

  if (statusCode >= 500) {
    console.error(err);
  }

  res.status(statusCode).json({
    error: {
      name,
      message
    }
  });
}