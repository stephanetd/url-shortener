import mongoose from 'mongoose';
import { Url } from '../models/url.model.js';
import { generateShortCode } from '../utils/generateShortCode.js';

const MAX_RETRIES = 5;

export async function createShortUrl(
  originalUrl: string,
  generateCode: () => string = generateShortCode) {
  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    try {
      return await Url.create({
        originalUrl,
        shortCode: generateCode(),
      });
    } catch (error) {
      const isCollision =
        error instanceof mongoose.mongo.MongoServerError &&
        error.code === 11000 &&
        error.keyPattern?.shortCode === 1;

      if (!isCollision) {
        throw error;
      }
    }
  }

  throw new Error('Unable to generate a unique short code');
}

