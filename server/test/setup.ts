import mongoose from 'mongoose';
import {
  beforeAll,
  afterEach,
  afterAll,
  inject,
} from 'vitest';

import {
  connectDatabase,
  disconnectDatabase,
} from '../src/config/database.js';
import { env } from '../src/config/env.js';

beforeAll(async () => {
  if (env.NODE_ENV !== 'test' || 
      env.MONGODB_URI !== 'mongodb://127.0.0.1:27018/url_shortener_test'
      ) {
        throw new Error("Unsafe test database configuration");
      }
  await connectDatabase();

  // Ensure Mongoose model initialization has completed.
  await Promise.all(
    Object.values(mongoose.models).map(
      (model) => model.init()
    )
  );
});

afterEach(async () => {
  if (mongoose.connection.readyState !== 1) {
    return;
  }

  if (mongoose.connection.name !== 'url_shortener_test') {
    throw new Error('Unsafe test database cleanup');
  }

  const collections = mongoose.connection.collections;

  for (const collection of Object.values(collections)) {
    await collection.deleteMany({});
  }
});

afterAll(async () => {
  await disconnectDatabase();
});