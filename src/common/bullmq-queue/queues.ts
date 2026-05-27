import { Queue } from "bullmq";
import { redisConnection } from "../../config/redis-connection.ts";
import { QUEUE_CONSTANTS } from "./queue.contants.ts";
import { APP_CONSTANTS } from "../constants/app.constants.ts";

export const reminderQueue = new Queue(QUEUE_CONSTANTS.REMINDER_QUEUE, {
  connection: redisConnection,
});

export const todoSummaryQueue = new Queue(QUEUE_CONSTANTS.TODO_SUMMARY_QUEUE, {
  connection: redisConnection,
});

export const rateLimitQueue = new Queue(QUEUE_CONSTANTS.RATE_LIMIT_QUEUE, {
  connection: redisConnection,
  defaultJobOptions: {
    attempts: APP_CONSTANTS.RETRY_ATTEMPTS,
    backoff: {
      type: "exponential",
      delay: APP_CONSTANTS.RETRY_DELAY_IN_MS,
    },
  },
});
