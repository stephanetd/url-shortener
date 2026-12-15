import type { ErrorRequestHandler } from 'express';

export const errorHandler: ErrorRequestHandler = ( err,_req,res,next) => {
  if (res.headersSent) {
    next(err);
    return;
  }

  const candidate = err.status ?? err.statusCode;

  const status =
    Number.isInteger(candidate) &&
    candidate >= 400 &&
    candidate <= 599
      ? candidate
      : 500;

  console.error(err);

  res.status(status).json({
    error: {
      message:
        status >= 500
          ? 'Internal server error'
          : status === 400
            ? 'Bad request'
            : 'Request failed',
    },
  });
};