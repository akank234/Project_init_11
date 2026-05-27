import { reminderQueue } from "../common/bullmq-queue/queues.ts";
import { logger } from "../app.ts";
import type { IReminders } from "./reminders.types.ts";
import { QUEUE_CONSTANTS } from "../common/bullmq-queue/queue.contants.ts";
import { APP_CONSTANTS } from "../common/constants/app.constants.ts";

const addReminderToQueue = async (reminder: IReminders, userId: string) => {
  try {
    let delay;

    if (reminder.reminderType === "fixed" && reminder.time) {
      delay = new Date(reminder.time).getTime() - new Date().getTime();

      await reminderQueue.add(
        QUEUE_CONSTANTS.FIXED_REMINDER_JOB,
        {
          reminderId: reminder.id,
        },
        {
          delay: Math.max(delay, 0),
          attempts: APP_CONSTANTS.RETRY_ATTEMPTS,
          backoff: {
            type: "exponential",
            delay: APP_CONSTANTS.RETRY_DELAY_IN_MS,
          },
        },
      );
    } else if (reminder.reminderType === "interval" && reminder.interval) {
      if (!reminder.lastExecutedAt) {
        delay = new Date().getTime() + new Date().setSeconds(reminder.interval);
      } else {
        delay =
          reminder.lastExecutedAt.getTime() +
          new Date().setSeconds(reminder.interval);
      }
      await reminderQueue.add(
        QUEUE_CONSTANTS.INTERVAL_REMINDER_JOB,
        {
          reminderId: reminder.id,
        },
        {
          repeat: {
            every: reminder.interval * 1000,
          },
          attempts: APP_CONSTANTS.RETRY_ATTEMPTS,
          backoff: {
            type: "exponential",
            delay: APP_CONSTANTS.RETRY_DELAY_IN_MS, // 5s, 10s, 20s
          },
        },
      );
    }

    return reminder;
  } catch (e) {
    logger.error(`Error in creating queue: ${e}`);
  }
};

export { addReminderToQueue };
