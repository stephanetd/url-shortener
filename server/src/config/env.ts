import { z } from 'zod';

/**Centralized environment variable configuration & validation */
const envSchema = z.object({
  NODE_ENV: z.enum([
    'development',
    'test',
    'production',
  ]),

  PORT: z.coerce.number().int().min(1).max(65535),
  MONGODB_URI: z.string().regex(/^mongodb(\+srv)?:\/\//),
  DB_NAME: z.string(),
  BASE_URL: z.url(),
  CLIENT_ORIGIN: z.url()
});

export const env = Object.freeze(
    envSchema.parse(process.env)
)