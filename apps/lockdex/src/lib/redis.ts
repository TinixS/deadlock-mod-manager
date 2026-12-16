import { redisConnectionOptions } from "@deadlock-mods/queue/connection";
import IORedis from "ioredis";
import { env } from "./env";
import { logger } from "./logger";

const redis = new IORedis(env.REDIS_URL, redisConnectionOptions);

redis.on("error", (error) => {
  logger.withError(error).error("Redis error");
});

redis.on("connect", () => {
  logger.info("Redis connected");
});

export default redis;
