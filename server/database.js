import mongoose from 'mongoose';

let connection;

export function connectDatabase() {
  if (!process.env.MONGODB_URI || (process.env.JWT_SECRET?.length ?? 0) < 32) {
    throw new Error('Set MONGODB_URI and a JWT_SECRET of at least 32 characters.');
  }
  connection ??= mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 5000,
    maxPoolSize: 10
  }).catch(error => {
    connection = undefined;
    throw error;
  });
  return connection;
}
