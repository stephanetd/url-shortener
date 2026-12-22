import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',

    projects: [
      {
        test: {
          name: 'unit',
          include: ['tests/unit/**/*.test.ts'],
        },
      },
      {
        test: {
          name: 'integration',
          include: ['tests/integration/**/*.test.ts'],

          globalSetup: ['./tests/global-setup.ts'],
          setupFiles: ['./tests/setup.ts'],

          fileParallelism: false,

          hookTimeout: 30000,
        },
      },
    ],
  },
});