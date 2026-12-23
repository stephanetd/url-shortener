import mongoose from 'mongoose';
import { env } from './env.js';

export async function connectDatabase(): Promise<void> {
  if (env.NODE_ENV === 'production') {
    console.log("Connection to MongoDB Atlas...");
    await mongoose.connect(env.MONGODB_URI, {
      dbName: "url-shortener-db"
    });
  } else {
    await mongoose.connect(env.MONGODB_URI);
  }
}

export async function disconnectDatabase(): Promise<void> {
  await mongoose.disconnect();
}