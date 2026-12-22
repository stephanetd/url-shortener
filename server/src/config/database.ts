import mongoose from 'mongoose';
import { env } from './env.js';

export async function connectDatabase(): Promise<void> {
  if (env.NODE_ENV === 'production') {
    console.log("Connection to MongoDB Atlas...");
    await mongoose.connect(env.MONGODB_URI, {
      dbName: "url-shortener-db"
    });
  } else {
    console.log("Connection to mongo-dev local container...");
    await mongoose.connect(env.MONGODB_URI);
  }
}

export async function disconnectDatabase(): Promise<void> {
  console.log("Disconnection from MongoDB...");
  await mongoose.disconnect();
}