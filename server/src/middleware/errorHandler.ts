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
  let message = 'Database Operation failed';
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
  if (err instanceof Error && 'type' in err) {

    if (err.type === 'entity.too.large') {
      statusCode = 413;
      message = 'Payload Too Large (exceeds 10 KB)';

    } else if (err.type === 'entity.parse.failed') {
      statusCode = 400;
      message = 'Invalid / Malformed JSON body';
    }
  }

  res.status(statusCode).json({
    error: {
      name,
      message
    }
  });
}