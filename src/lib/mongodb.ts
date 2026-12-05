import mongooseLib, { type Mongoose } from "mongoose";

export interface MongooseCache {
  conn: Mongoose | null;
  promise: Promise<Mongoose> | null;
}

declare global {
  var mongoose: MongooseCache | undefined;
}

const cached: MongooseCache = global.mongoose ?? {
  conn: null,
  promise: null,
};

if (!global.mongoose) {
  global.mongoose = cached;
}

export async function connectDB(): Promise<Mongoose> {
  if (cached.conn) {
    return cached.conn;
  }

  const rawUri = process.env.MONGODB_URI;
  const mongoUri = rawUri?.trim().replace(/^["']|["']$/g, "");
  if (!mongoUri) {
    throw new Error(
      "Thiếu biến môi trường MONGODB_URI. Vui lòng cấu hình trong file .env.local."
    );
  }
  if (
    !mongoUri.startsWith("mongodb://") &&
    !mongoUri.startsWith("mongodb+srv://")
  ) {
    throw new Error(
      "MONGODB_URI không hợp lệ: chỉ dán chuỗi bắt đầu bằng mongodb:// hoặc mongodb+srv:// (không dán kèm tên biến MONGODB_URI= vào ô Value)."
    );
  }

  if (!cached.promise) {
    const opts: mongooseLib.ConnectOptions = {
      bufferCommands: false,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 8000,
    };

    cached.promise = mongooseLib.connect(mongoUri, opts).then((m) => m);
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}

export default connectDB;
