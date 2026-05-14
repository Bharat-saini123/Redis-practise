import { createClient } from "redis";
import "dotenv/config.js";
const redisClient = createClient({
  url: process.env.REDIS_URL,
});

redisClient.on("connect", () => {
  console.log("✅ Redis connected");
});

redisClient.on("error", (err) => {
  console.error("❌ Redis error", err);
});

if (!redisClient.isOpen) {
  await redisClient.connect();
}

export default redisClient;
