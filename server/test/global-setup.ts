import { MongoMemoryServer } from 'mongodb-memory-server';
import type { TestProject } from 'vitest/node';

declare module 'vitest' {
  export interface ProvidedContext {
    mongoUri: string;
  }
}

export default async function setup({
  provide,
}: TestProject) {
  if (process.env.NODE_ENV !== 'test') {
    throw new Error('Expected test environment');
  }

  const mongoServer = await MongoMemoryServer.create();

  const mongoUri = mongoServer.getUri('url_shortener_test');

  provide('mongoUri', mongoUri);

  return async function teardown(): Promise<void> {
    await mongoServer.stop();
  };
}