import dotenv from "dotenv";
dotenv.config();
import app from "./app.js";
import { connectPostgres } from "./src/config/db.js";
import { connectRedis } from "./src/config/redis.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // ✅ Wait for both Redis and Postgres to connect
    await connectPostgres();
    await connectRedis();

    // ✅ Start Express server
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("❌ Failed to start server:", err.message);
    process.exit(1); // stop process if connection fails
  }
};

startServer();
