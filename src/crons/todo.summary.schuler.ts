import cron from "node-cron";
import { logger } from "../app.ts";
import { UserModel } from "../users/user.model.ts";
import usersService from "../users/users.service.ts";
import todoSummaryService from "../todo-summary/todo.summary.service.ts";
import { todoSummaryQueue } from "../common/bullmq-queue/queues.ts";
import { APP_CONSTANTS } from "../common/constants/app.constants.ts";

export const todoSummaryCron = () => {
  cron.schedule(
    "0 9 * * 5",
    async () => {
      const users = await usersService.getAllUsers();
      if (users) {
        for (const user of users) {
          const todoSummary = await todoSummaryService.getUserTodoSummary(
            user.id,
          );
          await todoSummaryQueue.add(
            "todoSummaryEmail",
            {
              email: user.email,
              todoSummary,
            },
            {
              attempts: APP_CONSTANTS.RETRY_ATTEMPTS,
              backoff: {
                type: "exponential",
                delay: APP_CONSTANTS.RETRY_DELAY_IN_MS,
              },
            },
          );
        }
      }
    },
    {
      timezone: "Asia/Kolkata",
    },
  );
};
