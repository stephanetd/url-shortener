import mongoose from 'mongoose';
import { env } from './env.js';

export async function connectDatabase(): Promise<void> {
  console.log("Connection to MongoDB...");
  await mongoose.connect(env.MONGODB_URI);
}

export async function disconnectDatabase(): Promise<void> {
  console.log("Disconnection from MongoDB...");
  await mongoose.disconnect();
}