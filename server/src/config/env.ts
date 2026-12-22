import { z } from 'zod';

/** Centralized environment variable configuration & validation */
const envSchema = z.object({
  NODE_ENV: z.enum([
    'development',
    'test',
    'production',
  ]).default('development'),

  PORT: z.coerce.number().int().min(1).max(65535),
  MONGODB_URI: z.string().regex(/^mongodb(\+srv)?:\/\//),
  PUBLIC_BASE_URL: z.url(),
  CLIENT_ORIGIN: z.url()
});

/* For debug purposes
console.log({
  cwd: process.cwd(),
  NODE_ENV: process.env.NODE_ENV,
  PORT: process.env.PORT,
  MONGODB_URI_DEFINED: !!process.env.MONGODB_URI,
  PUBLIC_BASE_URL: process.env.PUBLIC_BASE_URL,
  CLIENT_ORIGIN: process.env.CLIENT_ORIGIN,
});*/
export const env = Object.freeze(
    envSchema.parse(process.env)
);