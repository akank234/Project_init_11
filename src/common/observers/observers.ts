import { createObserver } from "./common.observer.ts";
import { QUEUE_CONSTANTS } from "../bullmq-queue/queue.contants.ts";

createObserver(QUEUE_CONSTANTS.REMINDER_QUEUE);
