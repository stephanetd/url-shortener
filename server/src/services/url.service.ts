import mongoose from 'mongoose';
import { Url } from '../models/url.model.js';
import { generateShortCode } from '../utils/generateShortCode.js';

import { ServiceUnavailableError } from '../errors/ServiceUnavailableError.js';

const MAX_ATTEMPTS = 5;

const isShortCodeCollision = (error: unknown): boolean => {
  if (typeof error !== 'object' || error === null) {
    return false;
  }

  return error instanceof mongoose.mongo.MongoServerError &&
        error.code === 11000 &&
         error.keyPattern?.shortCode === 1;
}

export async function getOriginalUrl(
  shortCode: string
): Promise<string | null> {
  const url = await Url
    .findOne({ shortCode }) // Retrive a matching document
    .select('originalUrl -_id') //  Retrieve only the necessary fields
    .lean(); // Return a plain JSON object without Mongoose document hydration

  return url?.originalUrl ?? null; //  ?? null ->  Explicitly represents a missing URL
}

export async function createShortUrl(
  originalUrl: string,
  generateCode: () => string = generateShortCode) {
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {

    try {
      return await Url.create({
        originalUrl,
        shortCode: generateCode(),
      });
    } catch (error) {
      if (!isShortCodeCollision(error)) {
        throw error;
      }
    }
  }

  throw new ServiceUnavailableError(
    'Unable to allocate a unique short code'
  );
}

