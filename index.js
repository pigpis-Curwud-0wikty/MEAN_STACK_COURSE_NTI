import express from "express";
import morgan from "morgan";
import fetch from "node-fetch";
import dotenv from "dotenv";
import { createClient } from "redis";
import logger from "./logger.js";

dotenv.config(); 

const app = express();
const PORT = 3000;

app.use(morgan("dev"));

const client = createClient({
  url: process.env.REDIS_URL,
});

client.on("connect", () => {
  logger.info("Connected to Redis Cloud successfully!");
  console.log("Connected to Redis Cloud");
});

client.on("error", (err) => {
  logger.error("Redis connection error: " + err);
  console.error(" Redis connection error:", err);
});

await client.connect();


app.get("/photos", async (req, res) => {
  try {
    const cachedData = await client.get("photos");

    if (cachedData) {
      logger.info("Data retrieved from Redis cache");
      console.log("Returned data from Redis cache");
      return res.json(JSON.parse(cachedData));
    }

    const response = await fetch("https://jsonplaceholder.typicode.com/photos");
    const data = await response.json();

    await client.setEx("photos", 30, JSON.stringify(data));
    logger.info("Data fetched from API and cached in Redis");
    console.log("Data fetched from API and saved to Redis cache");

    res.json(data);
  } catch (error) {
    logger.error("Error fetching photos: " + error);
    console.error("Error fetching photos:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});


app.get("/clear", async (req, res) => {
  try {
    await client.del("photos");
    logger.info("Redis cache cleared");
    console.log("Redis cache cleared");
    res.send("Cache cleared successfully!");
  } catch (err) {
    logger.error("Error clearing cache: " + err);
    res.status(500).send("Failed to clear cache");
  }
});


app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
