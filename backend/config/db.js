const mongoose = require("mongoose");

const cache = globalThis.__mongooseCache || { conn: null, promise: null };
globalThis.__mongooseCache = cache;

const connectDB = async () => {
  if (cache.conn && mongoose.connection.readyState === 1) {
    return cache.conn;
  }

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is not configured");
  }

  if (!cache.promise) {
    cache.promise = mongoose.connect(uri, { bufferCommands: false }).catch(err => {
      cache.promise = null;
      throw err;
    });
  }

  cache.conn = await cache.promise;
  return cache.conn;
};

module.exports = connectDB;
