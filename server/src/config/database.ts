import mongoose from 'mongoose';

export async function connectDatabase(): Promise<void> {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error('MONGODB_URI is required!');
  }

  console.log('Connecting to MongoDB...');

  await mongoose.connect(uri, {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 10000,
    dbName: 'url-shortener-db',
  });

}

export async function disconnectDatabase(): Promise<void> {
  console.log('Disconnecting from MongoDB...');
  await mongoose.disconnect();
}