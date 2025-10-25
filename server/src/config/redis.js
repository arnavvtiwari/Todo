import { createClient } from "redis";
import dotenv from "dotenv";
dotenv.config();

const redisClient = createClient({
  url: process.env.REDIS_URL || "redis://localhost:6379",
});

redisClient.on("error", (err) => console.error("❌ Redis error:", err.message));

export const connectRedis = async () => {
  try {
    await redisClient.connect();
    console.log("✅ Redis connected and ready");
  } catch (err) {
    console.error("❌ Redis connection failed:", err.message);
    throw err;
  }
};

export default redisClient;
