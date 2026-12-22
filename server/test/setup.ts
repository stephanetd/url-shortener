import mongoose from 'mongoose';
import {
  beforeAll,
  afterEach,
  afterAll,
  inject,
} from 'vitest';

// Retrieve and inject the temporary database URI.
process.env.MONGODB_URI = inject('mongoUri');

// Import application configuration only after injection.
const {
  connectDatabase,
  disconnectDatabase,
} = await import('../src/config/database.js');

beforeAll(async () => {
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