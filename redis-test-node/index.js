import express from "express";
import "dotenv/config";
import redis from "./lib/redis.js";
const port = process.env.PORT;

const app = express();

app.get("/set", async (req, res) => {
  const data = await redis.set("name", "Bharat");
  return res.status(200).json({ data, message: "redis data" });
});
app.get("/get", async (req, res) => {
  const name = await redis.get("name");
  return res.status(200).json({ name });
});

app.listen(port, () => console.log("Server is running on port " + port));
