import { before, after, beforeEach } from 'node:test';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import { Url } from '../../src/models/url.model.js';

export function setupTestDatabase(): void {
  let mongo: MongoMemoryServer | undefined;

  before(async () => {
    mongo = await MongoMemoryServer.create();

    await mongoose.connect(mongo.getUri());

    await Url.init();
  });

  beforeEach(async () => {
    await Url.deleteMany({});
  });

  after(async () => {
    try {
      await mongoose.disconnect();
    } finally {
      await mongo?.stop();
    }
  });
}