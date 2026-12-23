import { MongoMemoryServer } from 'mongodb-memory-server';

export default async function setup() {
  if (process.env.NODE_ENV !== 'test') {
    throw new Error('Expected test environment');
  }

  const mongoServer = await MongoMemoryServer.create({
    instance: {
      ip: '127.0.0.1',
      port: 27018,
      portGeneration: false,
      dbName: 'url_shortener_test'
    }
  });

  return async function teardown(): Promise<void> {
    await mongoServer.stop();
  };
}