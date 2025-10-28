import mongoose from 'mongoose';
import { env } from './env';

export async function connectToDatabase(): Promise<void> {
  if (!env.MONGODB_URI) {
    console.warn('MONGODB_URI not set. Skipping DB connection.');
    return;
  }

  mongoose.set('strictQuery', true);

  try {
    await mongoose.connect(env.MONGODB_URI);
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    // Do not throw to allow server to start without DB during scaffold
  }
}
