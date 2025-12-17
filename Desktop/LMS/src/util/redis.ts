import {Redis} from "ioredis";
import dotenv from "dotenv";
import { ApiError } from "./APIerror.js";
import { ApiResponse } from "./APIresponse.js";

dotenv.config();

const redisURL: string | undefined = process.env.REDIS_URL;

if (!redisURL) {
  throw new ApiError(500, "❌ Redis connection failed: REDIS_URL not defined");
}

export const redis = new Redis(redisURL);

redis.on("connect", () => {
  console.log(new ApiResponse(200, null, "✅ Redis connected successfully").message);
});

redis.on("error", (err) => {
  console.error(new ApiError(500, "❌ Redis error", [err.message]));
});
